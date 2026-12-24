/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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

@global export class TouchScreenTypesFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.input.motion.button.TouchScreenTypesFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TouchScreenTypesFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); TouchScreenTypesFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TouchScreenTypesFactory.jclinitDone = true;
        TouchScreenTypesFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TouchScreenTypesFactory | null = null;
    static get instance(): TouchScreenTypesFactory | null {
        TouchScreenTypesFactory.jclinit();
        return TouchScreenTypesFactory.jv_instance;
    }
    static set instance(value: TouchScreenTypesFactory | null) {
        TouchScreenTypesFactory.jclinit();
        TouchScreenTypesFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        TouchScreenTypesFactory.jv_instance = new TouchScreenTypesFactory().jinit_TouchScreenTypesFactory_0();
    }
    FINGER: TouchScreenType | null = null;
    NOTOUCH: TouchScreenType | null = null;
    STYLUS: TouchScreenType | null = null;
    UNDEFINED: TouchScreenType | null = null;

    jfields_TouchScreenTypesFactory(): void {
    this.FINGER = new TouchScreenType().jinit_TouchScreenType_1("Finger");
    this.NOTOUCH = new TouchScreenType().jinit_TouchScreenType_1("No Touch");
    this.STYLUS = new TouchScreenType().jinit_TouchScreenType_1("Stylus");
    this.UNDEFINED = new TouchScreenType().jinit_TouchScreenType_1("Undefined");
    }

    jinit_TouchScreenTypesFactory_0(): TouchScreenTypesFactory {
        super.jinit_JObject_0();
        this.jfields_TouchScreenTypesFactory();
        return this;
    }
    

    static getInstance(): TouchScreenTypesFactory | null {
        return TouchScreenTypesFactory.instance;
    }
}

