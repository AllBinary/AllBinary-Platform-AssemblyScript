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
// import org.allbinary.logic.math.SmallIntegerSingletonFactory

@global export class GeographicMapCellType extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.GeographicMapCellType";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GeographicMapCellType.jclinitDone) return;
        const jsaved = JThrowable.take(); GeographicMapCellType.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GeographicMapCellType.jclinitDone = true;
        GeographicMapCellType.jclinit_NULL_GEOGRAPHIC_MAP_CELL_TYPE_ARRAY(); if (JThrowable.pending !== null) return;
        GeographicMapCellType.jclinit_NULL_GEOGRAPHIC_MAP_CELL_TYPE(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_GEOGRAPHIC_MAP_CELL_TYPE_ARRAY: StaticArray<GeographicMapCellType | null> | null = null;
    static get NULL_GEOGRAPHIC_MAP_CELL_TYPE_ARRAY(): StaticArray<GeographicMapCellType | null> | null {
        GeographicMapCellType.jclinit();
        return GeographicMapCellType.jv_NULL_GEOGRAPHIC_MAP_CELL_TYPE_ARRAY;
    }
    static set NULL_GEOGRAPHIC_MAP_CELL_TYPE_ARRAY(value: StaticArray<GeographicMapCellType | null> | null) {
        GeographicMapCellType.jclinit();
        GeographicMapCellType.jv_NULL_GEOGRAPHIC_MAP_CELL_TYPE_ARRAY = value;
    }
    static jclinit_NULL_GEOGRAPHIC_MAP_CELL_TYPE_ARRAY(): void {
        GeographicMapCellType.jv_NULL_GEOGRAPHIC_MAP_CELL_TYPE_ARRAY = new StaticArray<GeographicMapCellType | null>(0);
    }
    @lazy static jv_NULL_GEOGRAPHIC_MAP_CELL_TYPE: GeographicMapCellType | null = null;
    static get NULL_GEOGRAPHIC_MAP_CELL_TYPE(): GeographicMapCellType | null {
        GeographicMapCellType.jclinit();
        return GeographicMapCellType.jv_NULL_GEOGRAPHIC_MAP_CELL_TYPE;
    }
    static set NULL_GEOGRAPHIC_MAP_CELL_TYPE(value: GeographicMapCellType | null) {
        GeographicMapCellType.jclinit();
        GeographicMapCellType.jv_NULL_GEOGRAPHIC_MAP_CELL_TYPE = value;
    }
    static jclinit_NULL_GEOGRAPHIC_MAP_CELL_TYPE(): void {
        GeographicMapCellType.jv_NULL_GEOGRAPHIC_MAP_CELL_TYPE = new GeographicMapCellType().jinit_GeographicMapCellType_2(JInteger.MIN_VALUE, 0);
    }
    logUtil: LogUtil | null = null;
    type: i32 = 0;

    jfields_GeographicMapCellType(): void {
    this.logUtil = LogUtil.getInstance();
    
    }
    

    jinit_GeographicMapCellType_2(type: i32, reset: i32): GeographicMapCellType {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_GeographicMapCellType();
        this.type = type;
        if (type != JInteger.MIN_VALUE) {
            let geographicMapCellTypeFactory: GeographicMapCellTypeFactory | null = GeographicMapCellTypeFactory.getInstance(); if (JThrowable.pending !== null) return this;
            let geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null = geographicMapCellTypeFactory!.getGeographicMapCellTypeArray(); if (JThrowable.pending !== null) return this;
            if (JArrays.get(geographicMapCellTypeArray, type) == null || reset == 1) { if (JThrowable.pending !== null) return this;
                JArrays.put(geographicMapCellTypeArray, type, this); if (JThrowable.pending !== null) return this;
            } else { if (JThrowable.pending !== null) return this;
                if (reset != -1) {
                    { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return this; }
                } if (JThrowable.pending !== null) return this;
            } if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getType(): i32 {
        return this.type;
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        return JObject.jtoString(jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(this.type));
    }
}

