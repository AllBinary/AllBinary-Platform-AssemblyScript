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
// package org.allbinary.game.tick
// import org.allbinary.layer.AllBinaryLayerManager

@global export class NullTickable extends JObject implements TickableInterface {

    jclassName(): string {
        return "org.allbinary.game.tick.NullTickable";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullTickable.jclinitDone) return;
        const jsaved = JThrowable.take(); NullTickable.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullTickable.jclinitDone = true;
        NullTickable.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: NullTickable | null = null;
    static get SINGLETON(): NullTickable | null {
        NullTickable.jclinit();
        return NullTickable.jv_SINGLETON;
    }
    static set SINGLETON(value: NullTickable | null) {
        NullTickable.jclinit();
        NullTickable.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        NullTickable.jv_SINGLETON = new NullTickable().jinit_NullTickable_0();
    }
    NAME: string | null = null;

    jfields_NullTickable(): void {
    this.NAME = "NulLTickable";
    }

    jinit_NullTickable_0(): NullTickable {
        super.jinit_JObject_0();
        this.jfields_NullTickable();
        return this;
    }
    

    static getInstance(): NullTickable | null {
        return NullTickable.SINGLETON;
    }
    

    processTick(allBinaryLayerManager: AllBinaryLayerManager | null): void {
    }
    

    getName(): string | null {
        return this.NAME;
    }
}

