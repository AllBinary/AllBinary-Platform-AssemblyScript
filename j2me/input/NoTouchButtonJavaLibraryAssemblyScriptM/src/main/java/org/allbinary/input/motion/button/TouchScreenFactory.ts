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

@global export class TouchScreenFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.input.motion.button.TouchScreenFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TouchScreenFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); TouchScreenFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TouchScreenFactory.jclinitDone = true;
        TouchScreenFactory.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: TouchScreenFactory | null = null;
    static get SINGLETON(): TouchScreenFactory | null {
        TouchScreenFactory.jclinit();
        return TouchScreenFactory.jv_SINGLETON;
    }
    static set SINGLETON(value: TouchScreenFactory | null) {
        TouchScreenFactory.jclinit();
        TouchScreenFactory.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        TouchScreenFactory.jv_SINGLETON = new TouchScreenFactory().jinit_TouchScreenFactory_0();
    }
    multiTouch: bool = false;
    touch: bool = false;
    touchScreenType: TouchScreenType | null = null;

    jfields_TouchScreenFactory(): void {
    this.multiTouch = false;
    this.touch = false;
    this.touchScreenType = jnp<TouchScreenTypesFactory | null>(TouchScreenTypesFactory.getInstance()).NOTOUCH;
    }
    

    jinit_TouchScreenFactory_0(): TouchScreenFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_TouchScreenFactory();
        return this;
    }
    

    static getInstance(): TouchScreenFactory | null {
        return TouchScreenFactory.SINGLETON;
    }
    

    isMultiTouch(): bool {
        return this.multiTouch;
    }
    

    setTouch(touch: bool): void {
    }
    

    isTouch(): bool {
        return this.touch;
    }
    

    getTouchScreenType(): TouchScreenType | null {
        return this.touchScreenType;
    }
}

