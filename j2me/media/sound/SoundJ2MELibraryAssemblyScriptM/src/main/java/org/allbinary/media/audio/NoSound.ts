/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2022 AllBinary 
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
// import org.allbinary.logic.string.StringUtil

@global export class NoSound extends Sound {

    jclassName(): string {
        return "org.allbinary.media.audio.NoSound";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NoSound.jclinitDone) return;
        const jsaved = JThrowable.take(); NoSound.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NoSound.jclinitDone = true;
        NoSound.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: NoSound | null = null;
    static get instance(): NoSound | null {
        NoSound.jclinit();
        return NoSound.jv_instance;
    }
    static set instance(value: NoSound | null) {
        NoSound.jclinit();
        NoSound.jv_instance = value;
    }
    static jclinit_instance(): void {
        NoSound.jv_instance = new NoSound().jinit_NoSound_0();
    }
    

    static getInstance(): NoSound | null {
        return NoSound.instance;
    }
    

    jinit_NoSound_0(): NoSound {
        if (JThrowable.pending !== null) return this;
        super.jinit_Sound_1(jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING); if (JThrowable.pending !== null) return this;
        this.setPlayerP(NoPlayer.NO_PLAYER); if (JThrowable.pending !== null) return this;
        return this;
    }
}

