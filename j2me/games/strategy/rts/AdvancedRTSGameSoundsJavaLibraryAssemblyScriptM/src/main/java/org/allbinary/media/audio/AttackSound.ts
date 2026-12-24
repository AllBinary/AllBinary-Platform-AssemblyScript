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

@global export class AttackSound extends CompositeSound {

    jclassName(): string {
        return "org.allbinary.media.audio.AttackSound";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AttackSound.jclinitDone) return;
        const jsaved = JThrowable.take(); AttackSound.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AttackSound.jclinitDone = true;
        AttackSound.jclinit_soundInterface(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_soundInterface: Sound | null = null;
    static get soundInterface(): Sound | null {
        AttackSound.jclinit();
        return AttackSound.jv_soundInterface;
    }
    static set soundInterface(value: Sound | null) {
        AttackSound.jclinit();
        AttackSound.jv_soundInterface = value;
    }
    static jclinit_soundInterface(): void {
        AttackSound.jv_soundInterface = new AttackSound().jinit_AttackSound_0();
    }
    

    jinit_AttackSound_0(): AttackSound {
        if (JThrowable.pending !== null) return this;
        super.jinit_CompositeSound_1("resource:/wav/attack.wav");
        return this;
    }
    

    static getInstance(): Sound | null {
        return AttackSound.soundInterface;
    }
}

