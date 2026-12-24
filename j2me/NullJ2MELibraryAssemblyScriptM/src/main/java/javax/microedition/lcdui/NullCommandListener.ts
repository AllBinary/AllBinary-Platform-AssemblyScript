// Generated Code Do Not Modify
// package javax.microedition.lcdui

@global export class NullCommandListener extends JObject implements CommandListener {

    jclassName(): string {
        return "javax.microedition.lcdui.NullCommandListener";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullCommandListener.jclinitDone) return;
        const jsaved = JThrowable.take(); NullCommandListener.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullCommandListener.jclinitDone = true;
        NullCommandListener.jclinit_NULL_COMMAND_LISTENER(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_COMMAND_LISTENER: NullCommandListener | null = null;
    static get NULL_COMMAND_LISTENER(): NullCommandListener | null {
        NullCommandListener.jclinit();
        return NullCommandListener.jv_NULL_COMMAND_LISTENER;
    }
    static set NULL_COMMAND_LISTENER(value: NullCommandListener | null) {
        NullCommandListener.jclinit();
        NullCommandListener.jv_NULL_COMMAND_LISTENER = value;
    }
    static jclinit_NULL_COMMAND_LISTENER(): void {
        NullCommandListener.jv_NULL_COMMAND_LISTENER = new NullCommandListener().jinit_NullCommandListener_0();
    }

    jinit_NullCommandListener_0(): NullCommandListener {
        super.jinit_JObject_0();
        return this;
    }
    

    commandAction(c: Command | null, d: Displayable | null): void {
    }
}

