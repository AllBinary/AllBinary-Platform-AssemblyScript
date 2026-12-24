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
// package org.allbinary.game.input
// import org.allbinary.game.input.event.GameKeyEvent
// import org.allbinary.util.BasicArrayListD

@global export class NoPlayerGameInput extends PlayerGameInput {

    jclassName(): string {
        return "org.allbinary.game.input.NoPlayerGameInput";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NoPlayerGameInput.jclinitDone) return;
        const jsaved = JThrowable.take(); NoPlayerGameInput.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NoPlayerGameInput.jclinitDone = true;
        NoPlayerGameInput.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: NoPlayerGameInput | null = null;
    static get SINGLETON(): NoPlayerGameInput | null {
        NoPlayerGameInput.jclinit();
        return NoPlayerGameInput.jv_SINGLETON;
    }
    static set SINGLETON(value: NoPlayerGameInput | null) {
        NoPlayerGameInput.jclinit();
        NoPlayerGameInput.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        NoPlayerGameInput.jv_SINGLETON = new NoPlayerGameInput().jinit_NoPlayerGameInput_0();
    }
    

    static getInstance(): NoPlayerGameInput | null {
        return NoPlayerGameInput.SINGLETON;
    }
    

    jinit_NoPlayerGameInput_0(): NoPlayerGameInput {
        if (JThrowable.pending !== null) return this;
        super.jinit_PlayerGameInput_3(new BasicArrayListD().jinit_BasicArrayListD_0(), new BasicArrayListD().jinit_BasicArrayListD_0(), -1); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    onDownGameKeyEvent(gameKeyEvent: GameKeyEvent | null): void {
    }
    

    onUpGameKeyEvent(gameKeyEvent: GameKeyEvent | null): void {
    }
}

