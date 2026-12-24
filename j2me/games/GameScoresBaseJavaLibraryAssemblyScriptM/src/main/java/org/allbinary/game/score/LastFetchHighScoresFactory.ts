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
// package org.allbinary.game.score
// import org.allbinary.logic.NullUtil

@global export class LastFetchHighScoresFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.score.LastFetchHighScoresFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LastFetchHighScoresFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); LastFetchHighScoresFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LastFetchHighScoresFactory.jclinitDone = true;
        LastFetchHighScoresFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: Object | null = null;
    static get instance(): Object | null {
        LastFetchHighScoresFactory.jclinit();
        return LastFetchHighScoresFactory.jv_instance;
    }
    static set instance(value: Object | null) {
        LastFetchHighScoresFactory.jclinit();
        LastFetchHighScoresFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        LastFetchHighScoresFactory.jv_instance = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    highScoresArray: StaticArray<HighScores | null> | null = null;

    jfields_LastFetchHighScoresFactory(): void {
    this.highScoresArray = jnp<NoHighScoresFactory | null>(NoHighScoresFactory.getInstance()).NO_HIGH_SCORES;
    }

    jinit_LastFetchHighScoresFactory_0(): LastFetchHighScoresFactory {
        super.jinit_JObject_0();
        this.jfields_LastFetchHighScoresFactory();
        return this;
    }
    

    static getInstance(): LastFetchHighScoresFactory | null {
        if (JThrowable.pending !== null) return null;
        if (LastFetchHighScoresFactory.instance == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = new LastFetchHighScoresFactory().jinit_LastFetchHighScoresFactory_0(); if (JThrowable.pending !== null) return null; LastFetchHighScoresFactory.instance = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<LastFetchHighScoresFactory | null>(LastFetchHighScoresFactory.instance);
    }
}

