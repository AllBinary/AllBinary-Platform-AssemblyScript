/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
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
// import javax.microedition.lcdui.Displayable
// import org.allbinary.J2MEUtil
// import org.allbinary.canvas.Processor

@global export class ScreenRepaintProcessorFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.displayable.screen.ScreenRepaintProcessorFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ScreenRepaintProcessorFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); ScreenRepaintProcessorFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ScreenRepaintProcessorFactory.jclinitDone = true;
        ScreenRepaintProcessorFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ScreenRepaintProcessorFactory | null = null;
    static get instance(): ScreenRepaintProcessorFactory | null {
        ScreenRepaintProcessorFactory.jclinit();
        return ScreenRepaintProcessorFactory.jv_instance;
    }
    static set instance(value: ScreenRepaintProcessorFactory | null) {
        ScreenRepaintProcessorFactory.jclinit();
        ScreenRepaintProcessorFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        ScreenRepaintProcessorFactory.jv_instance = new ScreenRepaintProcessorFactory().jinit_ScreenRepaintProcessorFactory_0();
    }
    

    static getInstance(): ScreenRepaintProcessorFactory | null {
        return ScreenRepaintProcessorFactory.instance;
    }
    

    jinit_ScreenRepaintProcessorFactory_0(): ScreenRepaintProcessorFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    create(displayable: Displayable | null): Processor | null {
        if (JThrowable.pending !== null) return null;
        if (!J2MEUtil.isJ2ME()) { if (JThrowable.pending !== null) return null;
            return new ScreenRepaintProcessor().jinit_ScreenRepaintProcessor_1(displayable);
        } else { if (JThrowable.pending !== null) return null;
            return Processor.getInstance();
        } if (JThrowable.pending !== null) return null;
        return null;
    }
}

