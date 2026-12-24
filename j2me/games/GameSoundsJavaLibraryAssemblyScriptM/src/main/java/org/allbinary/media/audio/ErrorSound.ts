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

@global export class ErrorSound extends CompositeSound {

    jclassName(): string {
        return "org.allbinary.media.audio.ErrorSound";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ErrorSound.jclinitDone) return;
        const jsaved = JThrowable.take(); ErrorSound.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ErrorSound.jclinitDone = true;
        ErrorSound.jclinit_soundInterface(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_soundInterface: Sound | null = null;
    static get soundInterface(): Sound | null {
        ErrorSound.jclinit();
        return ErrorSound.jv_soundInterface;
    }
    static set soundInterface(value: Sound | null) {
        ErrorSound.jclinit();
        ErrorSound.jv_soundInterface = value;
    }
    static jclinit_soundInterface(): void {
        ErrorSound.jv_soundInterface = new ErrorSound().jinit_ErrorSound_0();
    }
    

    jinit_ErrorSound_0(): ErrorSound {
        if (JThrowable.pending !== null) return this;
        super.jinit_CompositeSound_1("resource:/wav/error.wav");
        return this;
    }
    

    static getInstance(): Sound | null {
        return ErrorSound.soundInterface;
    }
}

