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

@global export class SimpleGeographicMapCellPositionFactory extends JObject implements GeographicMapCellPositionFactoryInterface {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.SimpleGeographicMapCellPositionFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (SimpleGeographicMapCellPositionFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); SimpleGeographicMapCellPositionFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        SimpleGeographicMapCellPositionFactory.jclinitDone = true;
        SimpleGeographicMapCellPositionFactory.jclinit_NULL_GEOGRAPHIC_MAP_CELL_POSITION(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_GEOGRAPHIC_MAP_CELL_POSITION: GeographicMapCellPosition | null = null;
    static get NULL_GEOGRAPHIC_MAP_CELL_POSITION(): GeographicMapCellPosition | null {
        SimpleGeographicMapCellPositionFactory.jclinit();
        return SimpleGeographicMapCellPositionFactory.jv_NULL_GEOGRAPHIC_MAP_CELL_POSITION;
    }
    static set NULL_GEOGRAPHIC_MAP_CELL_POSITION(value: GeographicMapCellPosition | null) {
        SimpleGeographicMapCellPositionFactory.jclinit();
        SimpleGeographicMapCellPositionFactory.jv_NULL_GEOGRAPHIC_MAP_CELL_POSITION = value;
    }
    static jclinit_NULL_GEOGRAPHIC_MAP_CELL_POSITION(): void {
        SimpleGeographicMapCellPositionFactory.jv_NULL_GEOGRAPHIC_MAP_CELL_POSITION = new GeographicMapCellPosition().jinit_GeographicMapCellPosition_6(-1, -1, -1, -1, -1, -1);
    }

    jinit_SimpleGeographicMapCellPositionFactory_0(): SimpleGeographicMapCellPositionFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    getInstance7(geographicMapInterface: BasicGeographicMap | null, i_column: i32, i_row: i32, columns: i32, rows: i32, width: i32, height: i32): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        return new GeographicMapCellPosition().jinit_GeographicMapCellPosition_6(i_column, i_row, columns, rows, width, height);
    }
}

