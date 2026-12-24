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
// import org.allbinary.string.CommonStrings

@global export class NullHighScoresSingletonFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.score.NullHighScoresSingletonFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullHighScoresSingletonFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); NullHighScoresSingletonFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullHighScoresSingletonFactory.jclinitDone = true;
        NullHighScoresSingletonFactory.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: HighScores | null = null;
    static get SINGLETON(): HighScores | null {
        NullHighScoresSingletonFactory.jclinit();
        return NullHighScoresSingletonFactory.jv_SINGLETON;
    }
    static set SINGLETON(value: HighScores | null) {
        NullHighScoresSingletonFactory.jclinit();
        NullHighScoresSingletonFactory.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        NullHighScoresSingletonFactory.jv_SINGLETON = new HighScores().jinit_HighScores_3(jnp<CommonStrings | null>(CommonStrings.getInstance()).LOADING, "High Scores Not Loaded", jnp<CommonStrings | null>(CommonStrings.getInstance()).PERIODS);
    }

    jinit_NullHighScoresSingletonFactory_0(): NullHighScoresSingletonFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): HighScores | null {
        return NullHighScoresSingletonFactory.SINGLETON;
    }
}

