import { useCallback, useState } from "react";
import { EneDialogList } from "../enedialog-list";

export interface UseDialogProps {
  component: React.ElementType,
  title: string,
  props?: any
  width?: number
  height?: number
  cancelSecondary?: boolean
}

export function useDialogList({ title, component, props: initialProps, width , height, cancelSecondary }: UseDialogProps) {
  const [open, setOpen] = useState(false);
  const [onSuccessCallback, setOnSuccessCallback] = useState<((result: any) => void) | null>(null);
  const [onCancelCallback, setOnCancelCallback] = useState<(() => void) | null>(null);
  const [dialogProps, setDialogProps] = useState<any>(initialProps);

  

  const showDialog = useCallback(
    (callbacks: {
      onSuccess: (result: any) => void;
      onCancel?: () => void;
      props?: any;
    }) => {
      setOnSuccessCallback(() => callbacks.onSuccess);
      setOnCancelCallback(() => callbacks.onCancel || null);
      setDialogProps(callbacks.props !== undefined ? callbacks.props : initialProps); 
      setOpen(true);
    },
    [initialProps]
  );

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen && onCancelCallback) {
      onCancelCallback?.();
    }
  };

  const handleSuccess = async (result: any) => {
    setOpen(false);
    try {
      if (onSuccessCallback) {
        onSuccessCallback(result);
      }
    } catch (error) {
      console.error("Error en useDialog", error);
    }
  };

  return {
    showDialog,
    renderDialog: () => (
      <EneDialogList
        props={dialogProps}
        title={title}
        open={open}
        onOpenChange={handleOpenChange}
        onCancel={() => setOpen(false)}
        onSuccess={handleSuccess}
        Component={component}
        width={width}
        height={height}
        cancelSecondary={cancelSecondary}
      />
    ),
  };
}