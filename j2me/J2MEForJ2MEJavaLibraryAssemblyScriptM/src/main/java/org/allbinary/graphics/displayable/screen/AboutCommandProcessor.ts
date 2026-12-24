/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2022 AllBinary
 * 
 * By agreeing to this license you and any business entity you represent are
 * legally bound to the AllBinary Open License Version 1 legal agreement.
 * 
 * You may obtain the AllBinary Open License Version 1 legal agreement from
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository.
 * 
 * Created By: Travis Berthelot
 * 
 */
// Generated Code Do Not Modify
// package org.allbinary.graphics.displayable.screen
// import javax.microedition.lcdui.Canvas
// import javax.microedition.lcdui.Command
// import javax.microedition.lcdui.CommandListener

@global export class AboutCommandProcessor extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.displayable.screen.AboutCommandProcessor";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AboutCommandProcessor.jclinitDone) return;
        const jsaved = JThrowable.take(); AboutCommandProcessor.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AboutCommandProcessor.jclinitDone = true;
        AboutCommandProcessor.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: AboutCommandProcessor | null = null;
    static get instance(): AboutCommandProcessor | null {
        AboutCommandProcessor.jclinit();
        return AboutCommandProcessor.jv_instance;
    }
    static set instance(value: AboutCommandProcessor | null) {
        AboutCommandProcessor.jclinit();
        AboutCommandProcessor.jv_instance = value;
    }
    static jclinit_instance(): void {
        AboutCommandProcessor.jv_instance = new AboutCommandProcessor().jinit_AboutCommandProcessor_0();
    }

    jinit_AboutCommandProcessor_0(): AboutCommandProcessor {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): AboutCommandProcessor | null {
        return AboutCommandProcessor.instance;
    }
    

    process(midletCommandListener: CommandListener | null, command: Command | null, canvas: Canvas | null): void {
        if (JThrowable.pending !== null) return;
        midletCommandListener!.commandAction(command, canvas); if (JThrowable.pending !== null) return;
    }
}

