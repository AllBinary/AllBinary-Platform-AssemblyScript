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
// package org.allbinary.game.part

@global export class PartInterfaceUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.game.part.PartInterfaceUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PartInterfaceUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); PartInterfaceUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PartInterfaceUtil.jclinitDone = true;
        PartInterfaceUtil.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: StaticArray<PartInterface | null> | null = null;
    static get SINGLETON(): StaticArray<PartInterface | null> | null {
        PartInterfaceUtil.jclinit();
        return PartInterfaceUtil.jv_SINGLETON;
    }
    static set SINGLETON(value: StaticArray<PartInterface | null> | null) {
        PartInterfaceUtil.jclinit();
        PartInterfaceUtil.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        PartInterfaceUtil.jv_SINGLETON = new StaticArray<PartInterface | null>(0);
    }

    jinit_PartInterfaceUtil_0(): PartInterfaceUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    static getZeroArray(): StaticArray<PartInterface | null> | null {
        return PartInterfaceUtil.SINGLETON;
    }
}

