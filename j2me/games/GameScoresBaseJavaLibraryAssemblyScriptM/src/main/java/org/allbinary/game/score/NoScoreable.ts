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
// package org.allbinary.game.score

@global export class NoScoreable extends Scoreable {

    jclassName(): string {
        return "org.allbinary.game.score.NoScoreable";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NoScoreable.jclinitDone) return;
        const jsaved = JThrowable.take(); NoScoreable.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NoScoreable.jclinitDone = true;
        NoScoreable.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: NoScoreable | null = null;
    static get SINGLETON(): NoScoreable | null {
        NoScoreable.jclinit();
        return NoScoreable.jv_SINGLETON;
    }
    static set SINGLETON(value: NoScoreable | null) {
        NoScoreable.jclinit();
        NoScoreable.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        NoScoreable.jv_SINGLETON = new NoScoreable().jinit_NoScoreable_0();
    }
    

    static getInstance(): NoScoreable | null {
        return NoScoreable.SINGLETON;
    }
    

    jinit_NoScoreable_0(): NoScoreable {
        if (JThrowable.pending !== null) return this;
        super.jinit_Scoreable_1(0);
        return this;
    }
    

    addPoints(points: i32): void {
    }
    

    removePoints(points: i32): void {
    }
}

