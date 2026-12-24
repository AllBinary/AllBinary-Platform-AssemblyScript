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
// package org.allbinary.resources
// import org.allbinary.logic.StdUtil
// import org.allbinary.util.ABHashtable

@global export class KeyValueFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.resources.KeyValueFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (KeyValueFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); KeyValueFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        KeyValueFactory.jclinitDone = true;
        KeyValueFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: KeyValueFactory | null = null;
    static get instance(): KeyValueFactory | null {
        KeyValueFactory.jclinit();
        return KeyValueFactory.jv_instance;
    }
    static set instance(value: KeyValueFactory | null) {
        KeyValueFactory.jclinit();
        KeyValueFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        KeyValueFactory.jv_instance = new KeyValueFactory().jinit_KeyValueFactory_0();
    }
    MAP: ABHashtable | null = null;

    jfields_KeyValueFactory(): void {
    this.MAP = jnp<StdUtil | null>(StdUtil.getInstance()).createHashtable();
    }

    jinit_KeyValueFactory_0(): KeyValueFactory {
        super.jinit_JObject_0();
        this.jfields_KeyValueFactory();
        return this;
    }
    

    static getInstance(): KeyValueFactory | null {
        return KeyValueFactory.instance;
    }
    

    get(key: string | null): string | null {
        if (JThrowable.pending !== null) return null;
        if (!this.MAP!.containsKey(changetype<Object | null>(key))) { if (JThrowable.pending !== null) return null;
            return key;
        } if (JThrowable.pending !== null) return null;
        return changetype<string | null>(this.MAP!.get(changetype<Object | null>(key)));
    }
}

