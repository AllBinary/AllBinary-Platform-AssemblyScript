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
// package org.allbinary.media.graphics.geography.map
// import org.allbinary.logic.communication.log.LogUtil

@global export class GeographicMapCellTypeFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.GeographicMapCellTypeFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GeographicMapCellTypeFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); GeographicMapCellTypeFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GeographicMapCellTypeFactory.jclinitDone = true;
        GeographicMapCellTypeFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: GeographicMapCellTypeFactory | null = null;
    static get instance(): GeographicMapCellTypeFactory | null {
        GeographicMapCellTypeFactory.jclinit();
        return GeographicMapCellTypeFactory.jv_instance;
    }
    static set instance(value: GeographicMapCellTypeFactory | null) {
        GeographicMapCellTypeFactory.jclinit();
        GeographicMapCellTypeFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        GeographicMapCellTypeFactory.jv_instance = new GeographicMapCellTypeFactory().jinit_GeographicMapCellTypeFactory_0();
    }
    logUtil: LogUtil | null = null;
    geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null = null;

    jfields_GeographicMapCellTypeFactory(): void {
    this.logUtil = LogUtil.getInstance();
    this.geographicMapCellTypeArray = new StaticArray<GeographicMapCellType | null>(512);
    }

    jinit_GeographicMapCellTypeFactory_0(): GeographicMapCellTypeFactory {
        super.jinit_JObject_0();
        this.jfields_GeographicMapCellTypeFactory();
        return this;
    }
    

    static getInstance(): GeographicMapCellTypeFactory | null {
        return GeographicMapCellTypeFactory.instance;
    }
    

    get(type: i32): GeographicMapCellType | null {
        return JArrays.get(this.geographicMapCellTypeArray, type);
    }
    

    getGeographicMapCellTypeArray(): StaticArray<GeographicMapCellType | null> | null {
        return this.geographicMapCellTypeArray;
    }
    

    getStartType(): i32 {
        if (JThrowable.pending !== null) return 0;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    getEndType(): i32 {
        if (JThrowable.pending !== null) return 0;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    getEmptyType(): i32 {
        if (JThrowable.pending !== null) return 0;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    isPath(cellType: GeographicMapCellType | null): bool {
        if (JThrowable.pending !== null) return false;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return false; }
        return false;
    }
}

