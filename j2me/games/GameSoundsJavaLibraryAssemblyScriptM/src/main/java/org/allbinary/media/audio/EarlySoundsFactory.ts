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
// package org.allbinary.media.audio

@global export class EarlySoundsFactory extends BaseSoundsFactory {

    jclassName(): string {
        return "org.allbinary.media.audio.EarlySoundsFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (EarlySoundsFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); EarlySoundsFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        EarlySoundsFactory.jclinitDone = true;
        EarlySoundsFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: EarlySoundsFactory | null = null;
    static get instance(): EarlySoundsFactory | null {
        EarlySoundsFactory.jclinit();
        return EarlySoundsFactory.jv_instance;
    }
    static set instance(value: EarlySoundsFactory | null) {
        EarlySoundsFactory.jclinit();
        EarlySoundsFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        EarlySoundsFactory.jv_instance = new EarlySoundsFactory().jinit_EarlySoundsFactory_0();
    }

    jinit_EarlySoundsFactory_0(): EarlySoundsFactory {
        super.jinit_BaseSoundsFactory_0();
        return this;
    }
    

    getSoundInterfaceArray(): StaticArray<Sound | null> | null {
        if (JThrowable.pending !== null) return null;
        let soundInterfaceArray: StaticArray<Sound | null> | null = new StaticArray<Sound | null>(2);
        let index: i32 = 0;
        JArrays.put(soundInterfaceArray, index++, SelectSound.getInstance()); if (JThrowable.pending !== null) return null;
        JArrays.put(soundInterfaceArray, index++, ErrorSound.getInstance()); if (JThrowable.pending !== null) return null;
        return soundInterfaceArray;
    }
    

    static getInstance(): EarlySoundsFactory | null {
        return EarlySoundsFactory.instance;
    }
}

