import type { PropsWithChildren } from 'react'

import { Button, Dialog, Text } from '@chakra-ui/react'
import { DialogContent, toaster } from 'components/ui'
import { AlertDialogContext, type AlertDialogOptions } from 'hooks/useAlertDialog'
import { useCallback, useMemo, useState } from 'react'

function AlertDialogProvider({ children }: PropsWithChildren) {
  const [options, setOptions] = useState<AlertDialogOptions | null>(null)
  const [isConfirming, setIsConfirming] = useState(false)

  const closeAlertDialog = useCallback(() => {
    if (!isConfirming) setOptions(null)
  }, [isConfirming])

  const openAlertDialog = useCallback((nextOptions: AlertDialogOptions) => {
    setOptions(nextOptions)
  }, [])

  const handleConfirm = useCallback(async () => {
    if (!options || isConfirming) return

    try {
      setIsConfirming(true)
      await options.onConfirm?.()
      setOptions((current) => (current === options ? null : current))
    } catch {
      toaster.error({ title: 'Could not complete the action.', description: 'Please try again.' })
    } finally {
      setIsConfirming(false)
    }
  }, [isConfirming, options])

  const value = useMemo(() => ({ closeAlertDialog, openAlertDialog }), [closeAlertDialog, openAlertDialog])

  return (
    <AlertDialogContext.Provider value={value}>
      {children}
      <Dialog.Root
        closeOnEscape={!isConfirming}
        closeOnInteractOutside={!isConfirming}
        onOpenChange={(details) => {
          if (!details.open) closeAlertDialog()
        }}
        open={Boolean(options)}
        placement="center"
        role="alertdialog"
        size="sm"
      >
        <DialogContent closeButtonProps={{ disabled: isConfirming }}>
          <Dialog.Header>
            <Dialog.Title>{options?.title}</Dialog.Title>
          </Dialog.Header>
          <Dialog.Body>
            {typeof options?.description === 'string' ? (
              <Dialog.Description asChild>
                <Text textStyle="body">{options.description}</Text>
              </Dialog.Description>
            ) : (
              options?.description
            )}
          </Dialog.Body>
          <Dialog.Footer>
            <Dialog.ActionTrigger asChild>
              <Button colorPalette={options?.cancelColorPalette ?? 'gray'} disabled={isConfirming} variant="outline">
                {options?.cancelText ?? 'Cancel'}
              </Button>
            </Dialog.ActionTrigger>
            <Button
              colorPalette={options?.confirmColorPalette ?? 'primary'}
              loading={isConfirming}
              onClick={() => void handleConfirm()}
              variant="solid"
            >
              {options?.confirmText ?? 'Confirm'}
            </Button>
          </Dialog.Footer>
        </DialogContent>
      </Dialog.Root>
    </AlertDialogContext.Provider>
  )
}

export default AlertDialogProvider
