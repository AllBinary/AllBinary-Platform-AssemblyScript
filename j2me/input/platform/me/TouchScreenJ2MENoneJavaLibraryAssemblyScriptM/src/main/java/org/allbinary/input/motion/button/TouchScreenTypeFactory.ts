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
// package org.allbinary.input.motion.button

@global export class TouchScreenTypeFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.input.motion.button.TouchScreenTypeFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TouchScreenTypeFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); TouchScreenTypeFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TouchScreenTypeFactory.jclinitDone = true;
        TouchScreenTypeFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TouchScreenTypeFactory | null = null;
    static get instance(): TouchScreenTypeFactory | null {
        TouchScreenTypeFactory.jclinit();
        return TouchScreenTypeFactory.jv_instance;
    }
    static set instance(value: TouchScreenTypeFactory | null) {
        TouchScreenTypeFactory.jclinit();
        TouchScreenTypeFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        TouchScreenTypeFactory.jv_instance = new TouchScreenTypeFactory().jinit_TouchScreenTypeFactory_0();
    }
    

    static getInstance(): TouchScreenTypeFactory | null {
        return TouchScreenTypeFactory.instance;
    }
    

    jinit_TouchScreenTypeFactory_0(): TouchScreenTypeFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        let touchScreenFactory: TouchScreenFactory | null = TouchScreenFactory.getInstance(); if (JThrowable.pending !== null) return this;
        touchScreenFactory!.setTouch(false); if (JThrowable.pending !== null) return this;
        return this;
    }
}

