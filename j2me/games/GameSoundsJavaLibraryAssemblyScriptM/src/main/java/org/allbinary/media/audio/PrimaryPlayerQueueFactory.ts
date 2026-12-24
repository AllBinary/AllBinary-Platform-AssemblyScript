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

@global export class PrimaryPlayerQueueFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.media.audio.PrimaryPlayerQueueFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PrimaryPlayerQueueFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); PrimaryPlayerQueueFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PrimaryPlayerQueueFactory.jclinitDone = true;
        PrimaryPlayerQueueFactory.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: PlayerQueue | null = null;
    static get SINGLETON(): PlayerQueue | null {
        PrimaryPlayerQueueFactory.jclinit();
        return PrimaryPlayerQueueFactory.jv_SINGLETON;
    }
    static set SINGLETON(value: PlayerQueue | null) {
        PrimaryPlayerQueueFactory.jclinit();
        PrimaryPlayerQueueFactory.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        PrimaryPlayerQueueFactory.jv_SINGLETON = new PlayerQueue().jinit_PlayerQueue_1(4);
    }

    jinit_PrimaryPlayerQueueFactory_0(): PrimaryPlayerQueueFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): PlayerQueue | null {
        return PrimaryPlayerQueueFactory.SINGLETON;
    }
}

