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

@global export class SecondaryPlayerQueueFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.media.audio.SecondaryPlayerQueueFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (SecondaryPlayerQueueFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); SecondaryPlayerQueueFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        SecondaryPlayerQueueFactory.jclinitDone = true;
        SecondaryPlayerQueueFactory.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: PlayerQueue | null = null;
    static get SINGLETON(): PlayerQueue | null {
        SecondaryPlayerQueueFactory.jclinit();
        return SecondaryPlayerQueueFactory.jv_SINGLETON;
    }
    static set SINGLETON(value: PlayerQueue | null) {
        SecondaryPlayerQueueFactory.jclinit();
        SecondaryPlayerQueueFactory.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        SecondaryPlayerQueueFactory.jv_SINGLETON = new PlayerQueue().jinit_PlayerQueue_1(4);
    }

    jinit_SecondaryPlayerQueueFactory_0(): SecondaryPlayerQueueFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): PlayerQueue | null {
        return SecondaryPlayerQueueFactory.SINGLETON;
    }
}

