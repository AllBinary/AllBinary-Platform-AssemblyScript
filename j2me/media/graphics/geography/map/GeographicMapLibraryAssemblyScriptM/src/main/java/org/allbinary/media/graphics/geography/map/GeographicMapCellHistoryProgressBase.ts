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
// package org.allbinary.media.graphics.geography.map

@global export class GeographicMapCellHistoryProgressBase extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.GeographicMapCellHistoryProgressBase";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GeographicMapCellHistoryProgressBase.jclinitDone) return;
        const jsaved = JThrowable.take(); GeographicMapCellHistoryProgressBase.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GeographicMapCellHistoryProgressBase.jclinitDone = true;
        GeographicMapCellHistoryProgressBase.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: GeographicMapCellHistoryProgressBase | null = null;
    static get instance(): GeographicMapCellHistoryProgressBase | null {
        GeographicMapCellHistoryProgressBase.jclinit();
        return GeographicMapCellHistoryProgressBase.jv_instance;
    }
    static set instance(value: GeographicMapCellHistoryProgressBase | null) {
        GeographicMapCellHistoryProgressBase.jclinit();
        GeographicMapCellHistoryProgressBase.jv_instance = value;
    }
    static jclinit_instance(): void {
        GeographicMapCellHistoryProgressBase.jv_instance = new GeographicMapCellHistoryProgressBase().jinit_GeographicMapCellHistoryProgressBase_0();
    }
    

    static getInstance(): GeographicMapCellHistoryProgressBase | null {
        return GeographicMapCellHistoryProgressBase.instance;
    }
    

    jinit_GeographicMapCellHistoryProgressBase_0(): GeographicMapCellHistoryProgressBase {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    init(): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    isAnyProgress(): bool {
        if (JThrowable.pending !== null) return false;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
}

