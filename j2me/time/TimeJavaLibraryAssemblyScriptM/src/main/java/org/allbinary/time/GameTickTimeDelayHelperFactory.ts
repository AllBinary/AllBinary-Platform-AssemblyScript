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
// package org.allbinary.time

@global export class GameTickTimeDelayHelperFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.time.GameTickTimeDelayHelperFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GameTickTimeDelayHelperFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); GameTickTimeDelayHelperFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GameTickTimeDelayHelperFactory.jclinitDone = true;
        GameTickTimeDelayHelperFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: GameTickTimeDelayHelper | null = null;
    static get instance(): GameTickTimeDelayHelper | null {
        GameTickTimeDelayHelperFactory.jclinit();
        return GameTickTimeDelayHelperFactory.jv_instance;
    }
    static set instance(value: GameTickTimeDelayHelper | null) {
        GameTickTimeDelayHelperFactory.jclinit();
        GameTickTimeDelayHelperFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        GameTickTimeDelayHelperFactory.jv_instance = new GameTickTimeDelayHelper().jinit_GameTickTimeDelayHelper_1(-1);
    }
    

    static getInstance(): GameTickTimeDelayHelper | null {
        return GameTickTimeDelayHelperFactory.instance;
    }
    

    jinit_GameTickTimeDelayHelperFactory_0(): GameTickTimeDelayHelperFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
}

