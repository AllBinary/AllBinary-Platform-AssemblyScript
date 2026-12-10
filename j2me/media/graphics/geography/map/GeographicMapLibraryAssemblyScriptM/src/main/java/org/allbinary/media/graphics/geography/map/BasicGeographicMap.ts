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
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.layer.Layer
// import org.allbinary.logic.math.MathUtil
// import org.allbinary.util.BasicArrayList

@global export class BasicGeographicMap extends SimpleGeographicMap implements GeographicMapInterface {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.BasicGeographicMap";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (BasicGeographicMap.jclinitDone) return;
        BasicGeographicMap.jclinitDone = true;
        BasicGeographicMap.jclinit_NULL_BASIC_GEOGRAPHIC_MAP_ARRAY(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_BASIC_GEOGRAPHIC_MAP_ARRAY: StaticArray<BasicGeographicMap | null> | null = null;
    static get NULL_BASIC_GEOGRAPHIC_MAP_ARRAY(): StaticArray<BasicGeographicMap | null> | null {
        BasicGeographicMap.jclinit();
        return BasicGeographicMap.jv_NULL_BASIC_GEOGRAPHIC_MAP_ARRAY;
    }
    static set NULL_BASIC_GEOGRAPHIC_MAP_ARRAY(value: StaticArray<BasicGeographicMap | null> | null) {
        BasicGeographicMap.jclinit();
        BasicGeographicMap.jv_NULL_BASIC_GEOGRAPHIC_MAP_ARRAY = value;
    }
    static jclinit_NULL_BASIC_GEOGRAPHIC_MAP_ARRAY(): void {
        BasicGeographicMap.jv_NULL_BASIC_GEOGRAPHIC_MAP_ARRAY = new StaticArray<BasicGeographicMap | null>(0);
    }
    mathUtil: MathUtil | null = null;
    geographicMapCellPositionFactory: BasicGeographicMapCellPositionFactory | null = null;
    geographicMapCellPositionFactoryInterface: GeographicMapCellPositionFactoryInterface | null = null;
    geographicMapCellTypeFactory_BasicGeographicMap: GeographicMapCellTypeFactory | null = null;

    jfields_BasicGeographicMap(): void {
    this.mathUtil = MathUtil.getInstance();
    
    
    
    }
    

    jinit_BasicGeographicMap_9(id: JInteger | null, name: string | null, cellTypeIdToGeographicMapCellType: StaticArray<i32> | null, tiledLayer: AllBinaryTiledLayer | null, foregroundBasicColor: BasicColor | null, backgroundBasicColor: BasicColor | null, geographicMapCellPositionFactoryInterface: GeographicMapCellPositionFactoryInterface | null, geographicMapCellPositionBaseFactory: GeographicMapCellPositionBaseFactory | null, geographicMapCellTypeFactory: GeographicMapCellTypeFactory | null): BasicGeographicMap {
        super.jinit_SimpleGeographicMap_6(id, name, cellTypeIdToGeographicMapCellType, tiledLayer, foregroundBasicColor, backgroundBasicColor);
        this.jfields_BasicGeographicMap();
        this.geographicMapCellPositionFactoryInterface = geographicMapCellPositionFactoryInterface;
        this.geographicMapCellPositionFactory = geographicMapCellPositionBaseFactory!.getInstance1(this); if (JThrowable.pending !== null) return this;
        this.geographicMapCellTypeFactory_BasicGeographicMap = geographicMapCellTypeFactory;
        return this;
    }
    

    getCellPosition(direction: i32, oldGeographicMapCellPosition: GeographicMapCellPosition | null): GeographicMapCellPosition | null {
        switch (direction) {
            case 0:
                return this.geographicMapCellPositionFactory!.getAt(oldGeographicMapCellPosition!.getColumn() - 1, oldGeographicMapCellPosition!.getRow());
            case 1:
                return this.geographicMapCellPositionFactory!.getAt(oldGeographicMapCellPosition!.getColumn() + 1, oldGeographicMapCellPosition!.getRow());
            case 2:
                return this.geographicMapCellPositionFactory!.getAt(oldGeographicMapCellPosition!.getColumn(), oldGeographicMapCellPosition!.getRow() - 1);
            case 3:
                return this.geographicMapCellPositionFactory!.getAt(oldGeographicMapCellPosition!.getColumn(), oldGeographicMapCellPosition!.getRow() + 1);
            default:
                { JThrowable.raise(new JException().jinit_JException_1("Only Four Directions")); return null; }
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    getCellPositionNoThrow(direction: i32, oldGeographicMapCellPosition: GeographicMapCellPosition | null): GeographicMapCellPosition | null {
        switch (direction) {
            case 0:
                if (oldGeographicMapCellPosition!.getColumn() - 1 >= 0) {
                    return this.geographicMapCellPositionFactory!.getAt(oldGeographicMapCellPosition!.getColumn() - 1, oldGeographicMapCellPosition!.getRow());
                } else {
                    return SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
                } if (JThrowable.pending !== null) return null;
            case 1:
                if (oldGeographicMapCellPosition!.getColumn() + 1 < this.getAllBinaryTiledLayer()!.getColumns()) {
                    return this.geographicMapCellPositionFactory!.getAt(oldGeographicMapCellPosition!.getColumn() + 1, oldGeographicMapCellPosition!.getRow());
                } else {
                    return SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
                } if (JThrowable.pending !== null) return null;
            case 2:
                if (oldGeographicMapCellPosition!.getRow() - 1 >= 0) {
                    return this.geographicMapCellPositionFactory!.getAt(oldGeographicMapCellPosition!.getColumn(), oldGeographicMapCellPosition!.getRow() - 1);
                } else {
                    return SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
                } if (JThrowable.pending !== null) return null;
            case 3:
                if (oldGeographicMapCellPosition!.getRow() + 1 < this.getAllBinaryTiledLayer()!.getRows()) {
                    return this.geographicMapCellPositionFactory!.getAt(oldGeographicMapCellPosition!.getColumn(), oldGeographicMapCellPosition!.getRow() + 1);
                } else {
                    return SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
                } if (JThrowable.pending !== null) return null;
            default:
                return SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    isOfFourDirections(oldGeographicMapCellPosition: GeographicMapCellPosition | null, newGeographicMapCellPosition: GeographicMapCellPosition | null): bool {
        for (let index: i32 = 0; index < 4; index++) {
            if (newGeographicMapCellPosition == this.getCellPositionNoThrow(index, oldGeographicMapCellPosition)) {
                return true;
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    getCellPositionAtXY(x: i32, y: i32): GeographicMapCellPosition | null {
        let allBinaryTiledLayer: AllBinaryTiledLayer | null = this.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return null;
        let i_column: i32 = this.mathUtil!.abs(x / allBinaryTiledLayer!.getCellHeight()); if (JThrowable.pending !== null) return null;
        let i_row: i32 = this.mathUtil!.abs(y / allBinaryTiledLayer!.getCellWidth()); if (JThrowable.pending !== null) return null;
        return this.geographicMapCellPositionFactory!.getAt(i_column, i_row);
    }
    

    getCellPositionAtXYNoThrow(x: i32, y: i32): GeographicMapCellPosition | null {
        let allBinaryTiledLayer: AllBinaryTiledLayer | null = this.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return null;
        let i_column: i32 = this.mathUtil!.abs(x / allBinaryTiledLayer!.getCellHeight()); if (JThrowable.pending !== null) return null;
        let i_row: i32 = this.mathUtil!.abs(y / allBinaryTiledLayer!.getCellWidth()); if (JThrowable.pending !== null) return null;
        if (allBinaryTiledLayer!.getColumns() > i_column && allBinaryTiledLayer!.getRows() > i_row) {
            do {
                return this.geographicMapCellPositionFactory!.getAt(i_column, i_row);
            } while (false); if (JThrowable.pending != null) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                return SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
            } if (JThrowable.pending !== null) return null;
        } else {
            return SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    isOnMap(geographicMapCellPosition: GeographicMapCellPosition | null): bool {
        let allBinaryTiledLayer: AllBinaryTiledLayer | null = this.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return false;
        let i_column: i32 = geographicMapCellPosition!.getColumn(); if (JThrowable.pending !== null) return false;
        let i_row: i32 = geographicMapCellPosition!.getRow(); if (JThrowable.pending !== null) return false;
        if (allBinaryTiledLayer!.getColumns() > i_column && allBinaryTiledLayer!.getRows() > i_row) {
            return true;
        } else {
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    getCellPositionAtNoThrow(x: i32, y: i32, x2: i32, y2: i32, geographicMapCellPositionList: BasicArrayList | null): BasicArrayList | null {
        geographicMapCellPositionList!.clear(); if (JThrowable.pending !== null) return null;
        let allBinaryTiledLayer: AllBinaryTiledLayer | null = this.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return null;
        let i_columnMin: i32 = this.mathUtil!.abs(x / allBinaryTiledLayer!.getCellHeight()); if (JThrowable.pending !== null) return null;
        let i_rowMin: i32 = this.mathUtil!.abs(y / allBinaryTiledLayer!.getCellWidth()); if (JThrowable.pending !== null) return null;
        let i_columnMax: i32 = this.mathUtil!.abs(x2 / allBinaryTiledLayer!.getCellHeight()) + 1; if (JThrowable.pending !== null) return null;
        let i_rowMax: i32 = this.mathUtil!.abs(y2 / allBinaryTiledLayer!.getCellWidth()) + 1; if (JThrowable.pending !== null) return null;
        for (let columnIndex: i32 = i_columnMin; columnIndex < i_columnMax; columnIndex++) {
            for (let rowIndex: i32 = i_rowMin; rowIndex < i_rowMax; rowIndex++) {
                if (allBinaryTiledLayer!.getColumns() > columnIndex && allBinaryTiledLayer!.getRows() > rowIndex) {
                    geographicMapCellPositionList!.add(this.geographicMapCellPositionFactory!.getAt(columnIndex, rowIndex)); if (JThrowable.pending !== null) return null;
                } if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return geographicMapCellPositionList;
    }
    

    getCellPositionsAt(layer: Layer | null, currentCellPositionArray: StaticArray<StaticArray<GeographicMapCellPosition | null> | null> | null, cellPositionArray: StaticArray<StaticArray<GeographicMapCellPosition | null> | null> | null): bool {
        let hasChanged: bool = false;
        let size: i32 = cellPositionArray!.length;
        let size2: i32 = cellPositionArray![0]!.length;
        let xPortion: i32 = layer!.getXP() / (size - 1); if (JThrowable.pending !== null) return false;
        let yPortion: i32 = layer!.getYP() / (size - 1); if (JThrowable.pending !== null) return false;
        for (let index: i32 = 0; index < size; index++) {
            for (let index2: i32 = 0; index2 < size2; index2++) {
                let x: i32 = xPortion * index;
                let y: i32 = yPortion * index;
                cellPositionArray![index]![index2] = this.getCellPositionAtXY(x, y); if (JThrowable.pending !== null) return false;
                if (currentCellPositionArray![index]![index2] != cellPositionArray![index]![index2]) {
                    hasChanged = true;
                }
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return hasChanged;
    }
    

    getCellTypeAtXY(x: i32, y: i32): GeographicMapCellType | null {
        let cellPosition: GeographicMapCellPosition | null = this.getCellPositionAtXY(x, y); if (JThrowable.pending !== null) return null;
        return this.getCellTypeAt(cellPosition);
    }
    

    getGeographicMapCellPositionFactory(): BasicGeographicMapCellPositionFactory | null {
        return this.geographicMapCellPositionFactory;
    }
    

    getGeographicMapCellPositionFactoryInterface(): GeographicMapCellPositionFactoryInterface | null {
        return this.geographicMapCellPositionFactoryInterface;
    }
    

    getGeographicMapCellTypeFactory(): GeographicMapCellTypeFactory | null {
        return this.geographicMapCellTypeFactory_BasicGeographicMap;
    }
    

    getId(): JInteger | null {
        return super.getId();
    }
    

    getName(): string | null {
        return super.getName();
    }
    

    reset(): void {
        super.reset(); if (JThrowable.pending !== null) return;
    }
    

    getAllBinaryTiledLayer(): AllBinaryTiledLayer | null {
        return super.getAllBinaryTiledLayer();
    }
    

    getCellTypeFromMapCellTypeInt(cellTypeId: i32): i32 {
        return super.getCellTypeFromMapCellTypeInt(cellTypeId);
    }
    

    getCellTypeAt(cellPosition: GeographicMapCellPosition | null): GeographicMapCellType | null {
        return super.getCellTypeAt(cellPosition);
    }
    

    getForegroundBasicColor(): BasicColor | null {
        return super.getForegroundBasicColor();
    }
    

    getBackgroundBasicColor(): BasicColor | null {
        return super.getBackgroundBasicColor();
    }
}

