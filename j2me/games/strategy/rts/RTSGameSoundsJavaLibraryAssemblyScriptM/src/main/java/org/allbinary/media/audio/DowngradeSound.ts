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

@global export class DowngradeSound extends CompositeSound {

    jclassName(): string {
        return "org.allbinary.media.audio.DowngradeSound";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (DowngradeSound.jclinitDone) return;
        const jsaved = JThrowable.take(); DowngradeSound.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        DowngradeSound.jclinitDone = true;
        DowngradeSound.jclinit_soundInterface(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_soundInterface: Sound | null = null;
    static get soundInterface(): Sound | null {
        DowngradeSound.jclinit();
        return DowngradeSound.jv_soundInterface;
    }
    static set soundInterface(value: Sound | null) {
        DowngradeSound.jclinit();
        DowngradeSound.jv_soundInterface = value;
    }
    static jclinit_soundInterface(): void {
        DowngradeSound.jv_soundInterface = new DowngradeSound().jinit_DowngradeSound_0();
    }
    

    jinit_DowngradeSound_0(): DowngradeSound {
        if (JThrowable.pending !== null) return this;
        super.jinit_CompositeSound_1("resource:/wav/downgrade.wav");
        return this;
    }
    

    static getInstance(): Sound | null {
        return DowngradeSound.soundInterface;
    }
}

