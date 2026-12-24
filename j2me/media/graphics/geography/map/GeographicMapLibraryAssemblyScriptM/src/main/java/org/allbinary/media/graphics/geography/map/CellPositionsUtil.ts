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
// import org.allbinary.util.BasicArrayList
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.util.BasicArrayListS

@global export class CellPositionsUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.CellPositionsUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CellPositionsUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); CellPositionsUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CellPositionsUtil.jclinitDone = true;
        CellPositionsUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: CellPositionsUtil | null = null;
    static get instance(): CellPositionsUtil | null {
        CellPositionsUtil.jclinit();
        return CellPositionsUtil.jv_instance;
    }
    static set instance(value: CellPositionsUtil | null) {
        CellPositionsUtil.jclinit();
        CellPositionsUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        CellPositionsUtil.jv_instance = new CellPositionsUtil().jinit_CellPositionsUtil_0();
    }
    reusableSingleThreadedSurroundingList: BasicArrayList | null = null;
    surroundArray: StaticArray<StaticArray<i32> | null> | null = null;

    jfields_CellPositionsUtil(): void {
    this.reusableSingleThreadedSurroundingList = new BasicArrayListS().jinit_BasicArrayListS_1(8);
    this.surroundArray = StaticArray.fromArray<StaticArray<i32> | null>([StaticArray.fromArray<i32>([-1, -1]), StaticArray.fromArray<i32>([0, -1]), StaticArray.fromArray<i32>([1, -1]), StaticArray.fromArray<i32>([-1, 1]), StaticArray.fromArray<i32>([0, 1]), StaticArray.fromArray<i32>([1, 1]), StaticArray.fromArray<i32>([1, 0]), StaticArray.fromArray<i32>([-1, 0])]);
    }

    jinit_CellPositionsUtil_0(): CellPositionsUtil {
        super.jinit_JObject_0();
        this.jfields_CellPositionsUtil();
        return this;
    }
    

    static getInstance(): CellPositionsUtil | null {
        return CellPositionsUtil.instance;
    }
    

    getAll(geographicMapInterface: BasicGeographicMap | null, topRightGeographicMapCellPosition: GeographicMapCellPosition | null, columns: i32, rows: i32, reusableList: BasicArrayList | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        reusableList!.clear(); if (JThrowable.pending !== null) return null;
        let geographicMapCellPositionFactory: BasicGeographicMapCellPositionFactory | null = geographicMapInterface!.getGeographicMapCellPositionFactory(); if (JThrowable.pending !== null) return null;
        let lastColumn: i32 = topRightGeographicMapCellPosition!.getColumn() + columns; if (JThrowable.pending !== null) return null;
        let lastRow: i32 = topRightGeographicMapCellPosition!.getRow() + rows; if (JThrowable.pending !== null) return null;
        if ((columns > 1 && lastColumn > jnp<AllBinaryTiledLayer | null>(geographicMapInterface!.getAllBinaryTiledLayer()).getColumns()) || (rows > 1 && lastRow > jnp<AllBinaryTiledLayer | null>(geographicMapInterface!.getAllBinaryTiledLayer()).getRows())) { if (JThrowable.pending !== null) return null;
            return reusableList;
        } if (JThrowable.pending !== null) return null;
        for (let rowIndex: i32 = 0; rowIndex < rows; rowIndex++) {
            for (let columnIndex: i32 = 0; columnIndex < columns; columnIndex++) {
                let geographicMapCellPosition: GeographicMapCellPosition | null = geographicMapCellPositionFactory!.getAt(topRightGeographicMapCellPosition!.getColumn() + columnIndex, topRightGeographicMapCellPosition!.getRow() + rowIndex); if (JThrowable.pending !== null) return null;
                reusableList!.add(geographicMapCellPosition); if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return reusableList;
    }
    

    getAllSurrounding(geographicMapInterface: BasicGeographicMap | null, occupyList: BasicArrayList | null, reusableList: BasicArrayList | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        reusableList!.clear(); if (JThrowable.pending !== null) return null;
        for (let index: i32 = occupyList!.size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
            let layerGeographicMapCellPosition: GeographicMapCellPosition | null = changetype<GeographicMapCellPosition | null>(occupyList!.get(index)); if (JThrowable.pending !== null) return null;
            let surroundingGeographicMapCellPositionList: BasicArrayList | null = this.getAllSurroundingAt(geographicMapInterface, layerGeographicMapCellPosition, this.reusableSingleThreadedSurroundingList); if (JThrowable.pending !== null) return null;
            for (let index2: i32 = surroundingGeographicMapCellPositionList!.size() - 1; (index2 >= 0) && JThrowable.pending === null; index2--) {
                let geographicMapCellPosition: GeographicMapCellPosition | null = changetype<GeographicMapCellPosition | null>(surroundingGeographicMapCellPositionList!.get(index2)); if (JThrowable.pending !== null) return null;
                if (!reusableList!.contains(geographicMapCellPosition) && !occupyList!.contains(geographicMapCellPosition)) { if (JThrowable.pending !== null) return null;
                    reusableList!.add(geographicMapCellPosition); if (JThrowable.pending !== null) return null;
                } if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return reusableList;
    }
    

    getAllSurroundingAt(geographicMapInterface: BasicGeographicMap | null, layerGeographicMapCellPosition: GeographicMapCellPosition | null, reusableSurroundingList: BasicArrayList | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        reusableSurroundingList!.clear(); if (JThrowable.pending !== null) return null;
        let geographicMapCellPositionFactory: BasicGeographicMapCellPositionFactory | null = geographicMapInterface!.getGeographicMapCellPositionFactory(); if (JThrowable.pending !== null) return null;
        let tiledLayer: AllBinaryTiledLayer | null = geographicMapInterface!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return null;
        let row: i32 = 0;
        let column: i32 = 0;
        for (let index: i32 = 0; index < 8; index++) {
            { const jt = layerGeographicMapCellPosition!.getColumn() + JArrays.get(JArrays.get(this.surroundArray, index), 0); if (JThrowable.pending !== null) return null; column = jt; }; if (JThrowable.pending !== null) return null;
            { const jt = layerGeographicMapCellPosition!.getRow() + JArrays.get(JArrays.get(this.surroundArray, index), 1); if (JThrowable.pending !== null) return null; row = jt; }; if (JThrowable.pending !== null) return null;
            if (tiledLayer!.isOnTileLayer(column, row)) { if (JThrowable.pending !== null) return null;
                let geographicMapCellPosition: GeographicMapCellPosition | null = geographicMapCellPositionFactory!.getAt(column, row); if (JThrowable.pending !== null) return null;
                reusableSurroundingList!.add(geographicMapCellPosition); if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return reusableSurroundingList;
    }
}

