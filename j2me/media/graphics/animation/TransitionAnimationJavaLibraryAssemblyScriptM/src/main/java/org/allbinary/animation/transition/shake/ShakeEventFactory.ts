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
// package org.allbinary.animation.transition.shake

@global export class ShakeEventFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.animation.transition.shake.ShakeEventFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ShakeEventFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); ShakeEventFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ShakeEventFactory.jclinitDone = true;
        ShakeEventFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ShakeEventFactory | null = null;
    static get instance(): ShakeEventFactory | null {
        ShakeEventFactory.jclinit();
        return ShakeEventFactory.jv_instance;
    }
    static set instance(value: ShakeEventFactory | null) {
        ShakeEventFactory.jclinit();
        ShakeEventFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        ShakeEventFactory.jv_instance = new ShakeEventFactory().jinit_ShakeEventFactory_0();
    }
    MICRO: ShakeEvent | null = null;
    SMALL: ShakeEvent | null = null;
    MEDIUM: ShakeEvent | null = null;
    LARGE: ShakeEvent | null = null;

    jfields_ShakeEventFactory(): void {
    this.MICRO = new ShakeEvent().jinit_ShakeEvent_0();
    this.SMALL = new ShakeEvent().jinit_ShakeEvent_0();
    this.MEDIUM = new ShakeEvent().jinit_ShakeEvent_0();
    this.LARGE = new ShakeEvent().jinit_ShakeEvent_0();
    }

    jinit_ShakeEventFactory_0(): ShakeEventFactory {
        super.jinit_JObject_0();
        this.jfields_ShakeEventFactory();
        return this;
    }
    

    static getInstance(): ShakeEventFactory | null {
        return ShakeEventFactory.instance;
    }
    

    init(): void {
    }
}

