// Generated Code Do Not Modify
// package javax.microedition.lcdui
// import java.util.Stack

@global export class NullCanvas extends Canvas {

    jclassName(): string {
        return "javax.microedition.lcdui.NullCanvas";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullCanvas.jclinitDone) return;
        const jsaved = JThrowable.take(); NullCanvas.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullCanvas.jclinitDone = true;
        NullCanvas.jclinit_NULL_CANVAS(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_CANVAS: NullCanvas | null = null;
    static get NULL_CANVAS(): NullCanvas | null {
        NullCanvas.jclinit();
        return NullCanvas.jv_NULL_CANVAS;
    }
    static set NULL_CANVAS(value: NullCanvas | null) {
        NullCanvas.jclinit();
        NullCanvas.jv_NULL_CANVAS = value;
    }
    static jclinit_NULL_CANVAS(): void {
        NullCanvas.jv_NULL_CANVAS = new NullCanvas().jinit_NullCanvas_0();
    }
    

    jinit_NullCanvas_0(): NullCanvas {
        if (JThrowable.pending !== null) return this;
        super.jinit_Canvas_0();
        return this;
    }
    

    setFullScreenMode(mode: bool): void {
    }
    

    sizeChanged(w: i32, h: i32): void {
    }
    

    getCommandStack(): JStack | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    isCommand(command: Command | null): bool {
        if (JThrowable.pending !== null) return false;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    addCommand(command: Command | null): void {
    }
    

    removeCommand(command: Command | null): void {
    }
    

    removeAllCommands(): void {
    }
    

    setCommandListener(l: CommandListener | null): void {
    }
    

    getCustomCommandListener(): CommandListener | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    isPaused(): bool {
        if (JThrowable.pending !== null) return false;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
    

    removePauseCommand(): void {
    }
    

    pause(): void {
    }
    

    unPause(): void {
    }
    

    process(): void {
    }
    

    paint(graphics: Graphics | null): void {
    }
    

    destroy(): void {
    }
    

    setPaused(isPaused: bool): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    pointerDragged(x: i32, y: i32): void {
    }
    

    pointerPressed(x: i32, y: i32): void {
    }
    

    pointerReleased(x: i32, y: i32): void {
    }
}

