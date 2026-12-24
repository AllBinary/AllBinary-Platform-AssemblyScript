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
@global export class GameYouLoseSound extends CompositeSound {

    jclassName(): string {
        return "org.allbinary.media.audio.GameYouLoseSound";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GameYouLoseSound.jclinitDone) return;
        const jsaved = JThrowable.take(); GameYouLoseSound.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GameYouLoseSound.jclinitDone = true;
        GameYouLoseSound.jclinit_soundInterface(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_soundInterface: Sound | null = null;
    static get soundInterface(): Sound | null {
        GameYouLoseSound.jclinit();
        return GameYouLoseSound.jv_soundInterface;
    }
    static set soundInterface(value: Sound | null) {
        GameYouLoseSound.jclinit();
        GameYouLoseSound.jv_soundInterface = value;
    }
    static jclinit_soundInterface(): void {
        GameYouLoseSound.jv_soundInterface = new GameYouLoseSound().jinit_GameYouLoseSound_0();
    }
    

    jinit_GameYouLoseSound_0(): GameYouLoseSound {
        if (JThrowable.pending !== null) return this;
        super.jinit_CompositeSound_1("resource:/wav/youlose.wav");
        return this;
    }
    

    static getInstance(): Sound | null {
        return GameYouLoseSound.soundInterface;
    }
}

