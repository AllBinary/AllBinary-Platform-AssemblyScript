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
// package org.allbinary.game

@global export class NullIntermissionEnableListener extends JObject implements IntermissionEnableListenerInterface {

    jclassName(): string {
        return "org.allbinary.game.NullIntermissionEnableListener";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullIntermissionEnableListener.jclinitDone) return;
        const jsaved = JThrowable.take(); NullIntermissionEnableListener.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullIntermissionEnableListener.jclinitDone = true;
        NullIntermissionEnableListener.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: IntermissionEnableListenerInterface | null = null;
    static get SINGLETON(): IntermissionEnableListenerInterface | null {
        NullIntermissionEnableListener.jclinit();
        return NullIntermissionEnableListener.jv_SINGLETON;
    }
    static set SINGLETON(value: IntermissionEnableListenerInterface | null) {
        NullIntermissionEnableListener.jclinit();
        NullIntermissionEnableListener.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        NullIntermissionEnableListener.jv_SINGLETON = new NullIntermissionEnableListener().jinit_NullIntermissionEnableListener_0();
    }
    

    static getInstance(): IntermissionEnableListenerInterface | null {
        return NullIntermissionEnableListener.SINGLETON;
    }
    

    jinit_NullIntermissionEnableListener_0(): NullIntermissionEnableListener {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    notifyIntermission(enable: bool): void {
    }
}

