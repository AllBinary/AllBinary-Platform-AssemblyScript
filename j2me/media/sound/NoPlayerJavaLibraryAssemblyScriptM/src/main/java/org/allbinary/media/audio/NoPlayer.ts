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
// import javax.microedition.media.Control
// import org.allbinary.logic.string.StringUtil

@global export class NoPlayer extends BasicPlayer {

    jclassName(): string {
        return "org.allbinary.media.audio.NoPlayer";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NoPlayer.jclinitDone) return;
        const jsaved = JThrowable.take(); NoPlayer.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NoPlayer.jclinitDone = true;
        NoPlayer.jclinit_NO_PLAYER(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NO_PLAYER: NoPlayer | null = null;
    static get NO_PLAYER(): NoPlayer | null {
        NoPlayer.jclinit();
        return NoPlayer.jv_NO_PLAYER;
    }
    static set NO_PLAYER(value: NoPlayer | null) {
        NoPlayer.jclinit();
        NoPlayer.jv_NO_PLAYER = value;
    }
    static jclinit_NO_PLAYER(): void {
        NoPlayer.jv_NO_PLAYER = new NoPlayer().jinit_NoPlayer_0();
    }
    

    jinit_NoPlayer_0(): NoPlayer {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicPlayer_0();
        return this;
    }
    

    close(): void {
    }
    

    getContentType(): string | null {
        if (JThrowable.pending !== null) return null;
        return jnp<StringUtil | null>(StringUtil.getInstance()).NULL_STRING;
    }
    

    getControl(controlType: string | null): Control | null {
        if (JThrowable.pending !== null) return null;
        return new NullControl().jinit_NullControl_0();
    }
    

    getControls(): StaticArray<Control | null> | null {
        return changetype<StaticArray<Control | null> | null>(new StaticArray<Control | null>(0));
    }
}

