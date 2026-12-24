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
// import org.allbinary.logic.math.SmallIntegerSingletonFactory

@global export class Scoreable extends JObject implements ScoreableInterface {

    jclassName(): string {
        return "org.allbinary.game.score.Scoreable";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (Scoreable.jclinitDone) return;
        const jsaved = JThrowable.take(); Scoreable.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        Scoreable.jclinitDone = true;
        Scoreable.jclinit_ID(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_ID: JInteger | null = null;
    static get ID(): JInteger | null {
        Scoreable.jclinit();
        return Scoreable.jv_ID;
    }
    static set ID(value: JInteger | null) {
        Scoreable.jclinit();
        Scoreable.jv_ID = value;
    }
    static jclinit_ID(): void {
        Scoreable.jv_ID = jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(3);
    }
    points: i32 = 0;

    jfields_Scoreable(): void {
    
    }
    

    jinit_Scoreable_1(points: i32): Scoreable {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_Scoreable();
        this.points = points;
        return this;
    }
    

    addPoints(points: i32): void {
        if (JThrowable.pending !== null) return;
        this.points += points;
    }
    

    removePoints(points: i32): void {
        if (JThrowable.pending !== null) return;
        this.points -= points;
    }
    

    setPoints(points: i32): void {
        if (JThrowable.pending !== null) return;
        this.points = points;
    }
    

    getPoints(): i32 {
        return this.points;
    }
}

