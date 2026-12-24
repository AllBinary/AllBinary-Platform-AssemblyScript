/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2002 AllBinary 
 *  
 * By agreeing to this license you and any business entity you represent are 
 * legally bound to the AllBinary Open License Version 1 legal agreement. 
 *  
 * You may obtain the AllBinary Open License Version 1 legal agreement from 
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository. 
 *  
 * Created By: Travis Berthelot  
 */
// Generated Code Do Not Modify
// package org.allbinary.media.audio
// import org.allbinary.media.audio.CompositeSound
// import org.allbinary.media.audio.Sound

@global export class UpgradeSound extends CompositeSound {

    jclassName(): string {
        return "org.allbinary.media.audio.UpgradeSound";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (UpgradeSound.jclinitDone) return;
        const jsaved = JThrowable.take(); UpgradeSound.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        UpgradeSound.jclinitDone = true;
        UpgradeSound.jclinit_soundInterface(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_soundInterface: Sound | null = null;
    static get soundInterface(): Sound | null {
        UpgradeSound.jclinit();
        return UpgradeSound.jv_soundInterface;
    }
    static set soundInterface(value: Sound | null) {
        UpgradeSound.jclinit();
        UpgradeSound.jv_soundInterface = value;
    }
    static jclinit_soundInterface(): void {
        UpgradeSound.jv_soundInterface = new UpgradeSound().jinit_UpgradeSound_0();
    }
    

    jinit_UpgradeSound_0(): UpgradeSound {
        if (JThrowable.pending !== null) return this;
        super.jinit_CompositeSound_1("resource:/wav/upgrade.wav");
        return this;
    }
    

    static getInstance(): Sound | null {
        return UpgradeSound.soundInterface;
    }
}

