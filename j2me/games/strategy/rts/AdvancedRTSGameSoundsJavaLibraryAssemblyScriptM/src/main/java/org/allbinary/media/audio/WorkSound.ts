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

@global export class WorkSound extends CompositeSound {

    jclassName(): string {
        return "org.allbinary.media.audio.WorkSound";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (WorkSound.jclinitDone) return;
        const jsaved = JThrowable.take(); WorkSound.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        WorkSound.jclinitDone = true;
        WorkSound.jclinit_soundInterface(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_soundInterface: Sound | null = null;
    static get soundInterface(): Sound | null {
        WorkSound.jclinit();
        return WorkSound.jv_soundInterface;
    }
    static set soundInterface(value: Sound | null) {
        WorkSound.jclinit();
        WorkSound.jv_soundInterface = value;
    }
    static jclinit_soundInterface(): void {
        WorkSound.jv_soundInterface = new WorkSound().jinit_WorkSound_0();
    }
    

    jinit_WorkSound_0(): WorkSound {
        if (JThrowable.pending !== null) return this;
        super.jinit_CompositeSound_1("resource:/wav/work.wav");
        return this;
    }
    

    static getInstance(): Sound | null {
        return WorkSound.soundInterface;
    }
}

