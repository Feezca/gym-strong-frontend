import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogTitle,
} from "@/components/ui/dialog";
import { DialogDescription } from "@radix-ui/react-dialog";
import { useRef } from "react";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";

interface EneDialogProps {
    open: boolean;
    onOpenChange: (isOpen: boolean) => void;
    onCancel: () => void;
    onSuccess: (any: any) => void;
    Component: React.ElementType;
    title: string;
    props?: any;
    width?: number;
    height?: number;
    cancelSecondary?: boolean;
}

export const EneDialogList: React.FC<EneDialogProps> = ({
    open,
    onOpenChange,
    onCancel,
    onSuccess,
    Component,
    title,
    props,
    width,
    height,
    cancelSecondary,
}) => {
    const submitButtonRef = useRef<HTMLButtonElement>(null);
    if (!open) return null;

    const dialogStyle: React.CSSProperties = {
        minHeight: "300px",
    };

    if (width) {
        dialogStyle.width = typeof width === "number" ? `${width}px` : width;
        dialogStyle.maxWidth = typeof width === "number" ? `${width}px` : width;
    }

    if (height) {
        dialogStyle.height =
            typeof height === "number" ? `${height}px` : height;
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                className="w-full flex flex-col min-h-[500px]"
                style={dialogStyle}
                aria-describedby="dialog-description"
            >
                <DialogTitle className="text-xl font-semibold">
                    {title}
                    <Separator />
                </DialogTitle>
                <DialogDescription className="hidden">
                    {title}
                </DialogDescription>
                <div className="p-2 overflow-y-auto">
                    <Component
                        onSuccess={onSuccess}
                        props={props}
                        submitButtonRef={submitButtonRef}
                        dialog={true}
                    />
                </div>
                <DialogFooter className="fixed bottom-4 right-4">
                    {cancelSecondary ? (
                        <Button variant="outline" onClick={onCancel}>
                            Cerrar
                        </Button>
                    ) : (
                        <Button variant="default" onClick={onCancel}>
                            Cerrar
                        </Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
