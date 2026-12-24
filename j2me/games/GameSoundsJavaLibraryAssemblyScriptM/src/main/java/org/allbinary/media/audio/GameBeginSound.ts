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

//Use 8hz16bitmono for most J2ME
@global export class GameBeginSound extends CompositeSound {

    jclassName(): string {
        return "org.allbinary.media.audio.GameBeginSound";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GameBeginSound.jclinitDone) return;
        const jsaved = JThrowable.take(); GameBeginSound.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GameBeginSound.jclinitDone = true;
        GameBeginSound.jclinit_soundInterface(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_soundInterface: Sound | null = null;
    static get soundInterface(): Sound | null {
        GameBeginSound.jclinit();
        return GameBeginSound.jv_soundInterface;
    }
    static set soundInterface(value: Sound | null) {
        GameBeginSound.jclinit();
        GameBeginSound.jv_soundInterface = value;
    }
    static jclinit_soundInterface(): void {
        GameBeginSound.jv_soundInterface = new GameBeginSound().jinit_GameBeginSound_0();
    }
    

    jinit_GameBeginSound_0(): GameBeginSound {
        if (JThrowable.pending !== null) return this;
        super.jinit_CompositeSound_1("resource:/wav/begin.wav");
        return this;
    }
    

    static getInstance(): Sound | null {
        return GameBeginSound.soundInterface;
    }
}

