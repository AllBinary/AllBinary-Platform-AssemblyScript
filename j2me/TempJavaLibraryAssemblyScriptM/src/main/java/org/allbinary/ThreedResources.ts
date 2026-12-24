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
// package org.allbinary

@global export class ThreedResources extends JObject {

    jclassName(): string {
        return "org.allbinary.ThreedResources";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ThreedResources.jclinitDone) return;
        const jsaved = JThrowable.take(); ThreedResources.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ThreedResources.jclinitDone = true;
        ThreedResources.jclinit_threedResources(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_threedResources: ThreedResources | null = null;
    static get threedResources(): ThreedResources | null {
        ThreedResources.jclinit();
        return ThreedResources.jv_threedResources;
    }
    static set threedResources(value: ThreedResources | null) {
        ThreedResources.jclinit();
        ThreedResources.jv_threedResources = value;
    }
    static jclinit_threedResources(): void {
        ThreedResources.jv_threedResources = new ThreedResources().jinit_ThreedResources_0();
    }

    jinit_ThreedResources_0(): ThreedResources {
        super.jinit_JObject_0();
        return this;
    }
    

    static getThreedResources(): ThreedResources | null {
        return ThreedResources.threedResources;
    }
    

    add(): void {
    }
}

