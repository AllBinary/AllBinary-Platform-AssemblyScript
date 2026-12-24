/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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
// package org.allbinary.game.health

@global export class NullHealthListener extends JObject implements HealthListenerInterface {

    jclassName(): string {
        return "org.allbinary.game.health.NullHealthListener";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullHealthListener.jclinitDone) return;
        const jsaved = JThrowable.take(); NullHealthListener.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullHealthListener.jclinitDone = true;
        NullHealthListener.jclinit_NULL_HEALTH_LISTENER(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_HEALTH_LISTENER: NullHealthListener | null = null;
    static get NULL_HEALTH_LISTENER(): NullHealthListener | null {
        NullHealthListener.jclinit();
        return NullHealthListener.jv_NULL_HEALTH_LISTENER;
    }
    static set NULL_HEALTH_LISTENER(value: NullHealthListener | null) {
        NullHealthListener.jclinit();
        NullHealthListener.jv_NULL_HEALTH_LISTENER = value;
    }
    static jclinit_NULL_HEALTH_LISTENER(): void {
        NullHealthListener.jv_NULL_HEALTH_LISTENER = new NullHealthListener().jinit_NullHealthListener_0();
    }

    jinit_NullHealthListener_0(): NullHealthListener {
        super.jinit_JObject_0();
        return this;
    }
    

    onHealthChange(): void {
    }
}

