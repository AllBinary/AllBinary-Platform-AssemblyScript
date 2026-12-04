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
    @lazy static jv_NULL_GEOGRPAHIC_MAP_POSITION_AREA_BASE: GeographicMapCellPositionAreaBase | null = null;
    @lazy static js_NULL_GEOGRPAHIC_MAP_POSITION_AREA_BASE: bool = false;
    static get NULL_GEOGRPAHIC_MAP_POSITION_AREA_BASE(): GeographicMapCellPositionAreaBase | null {
        if (!GeographicMapCellPositionAreaBase.js_NULL_GEOGRPAHIC_MAP_POSITION_AREA_BASE) {
            GeographicMapCellPositionAreaBase.js_NULL_GEOGRPAHIC_MAP_POSITION_AREA_BASE = true;
            GeographicMapCellPositionAreaBase.jv_NULL_GEOGRPAHIC_MAP_POSITION_AREA_BASE = new GeographicMapCellPositionAreaBase().jinit_GeographicMapCellPositionAreaBase_0();
        }
        return GeographicMapCellPositionAreaBase.jv_NULL_GEOGRPAHIC_MAP_POSITION_AREA_BASE;
    }
    static set NULL_GEOGRPAHIC_MAP_POSITION_AREA_BASE(value: GeographicMapCellPositionAreaBase | null) {
        GeographicMapCellPositionAreaBase.js_NULL_GEOGRPAHIC_MAP_POSITION_AREA_BASE = true;
        GeographicMapCellPositionAreaBase.jv_NULL_GEOGRPAHIC_MAP_POSITION_AREA_BASE = value;
    }

    jinit_GeographicMapCellPositionAreaBase_0(): GeographicMapCellPositionAreaBase {
        super.jinit_JObject_0();
        return this;
    }
    

    getNextSurroundingGeographicMapCellPosition(): GeographicMapCellPosition | null {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getOccupyingGeographicMapCellPositionList(): BasicArrayList | null {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getSurroundingGeographicMapCellPositionList(): BasicArrayList | null {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    update(geographicMapInterface: BasicGeographicMap | null): void {
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
}

