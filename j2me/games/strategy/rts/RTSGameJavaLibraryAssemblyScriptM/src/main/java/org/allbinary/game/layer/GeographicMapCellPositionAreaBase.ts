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
// package org.allbinary.game.layer
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.util.BasicArrayList

@global export class GeographicMapCellPositionAreaBase extends JObject implements GeographicMapCellPositionAreaInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.GeographicMapCellPositionAreaBase";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GeographicMapCellPositionAreaBase.jclinitDone) return;
        const jsaved = JThrowable.take(); GeographicMapCellPositionAreaBase.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GeographicMapCellPositionAreaBase.jclinitDone = true;
        GeographicMapCellPositionAreaBase.jclinit_NULL_GEOGRPAHIC_MAP_POSITION_AREA_BASE(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_GEOGRPAHIC_MAP_POSITION_AREA_BASE: GeographicMapCellPositionAreaBase | null = null;
    static get NULL_GEOGRPAHIC_MAP_POSITION_AREA_BASE(): GeographicMapCellPositionAreaBase | null {
        GeographicMapCellPositionAreaBase.jclinit();
        return GeographicMapCellPositionAreaBase.jv_NULL_GEOGRPAHIC_MAP_POSITION_AREA_BASE;
    }
    static set NULL_GEOGRPAHIC_MAP_POSITION_AREA_BASE(value: GeographicMapCellPositionAreaBase | null) {
        GeographicMapCellPositionAreaBase.jclinit();
        GeographicMapCellPositionAreaBase.jv_NULL_GEOGRPAHIC_MAP_POSITION_AREA_BASE = value;
    }
    static jclinit_NULL_GEOGRPAHIC_MAP_POSITION_AREA_BASE(): void {
        GeographicMapCellPositionAreaBase.jv_NULL_GEOGRPAHIC_MAP_POSITION_AREA_BASE = new GeographicMapCellPositionAreaBase().jinit_GeographicMapCellPositionAreaBase_0();
    }

    jinit_GeographicMapCellPositionAreaBase_0(): GeographicMapCellPositionAreaBase {
        super.jinit_JObject_0();
        return this;
    }
    

    getNextSurroundingGeographicMapCellPosition(): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getOccupyingGeographicMapCellPositionList(): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getSurroundingGeographicMapCellPositionList(): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    update(geographicMapInterface: BasicGeographicMap | null): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
}

