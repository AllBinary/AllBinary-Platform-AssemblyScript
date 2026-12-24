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
// package org.allbinary.game.layer.geographic.map
// import org.allbinary.util.BasicArrayList
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.SimpleGeographicMapCellPositionFactory

@global export class LayerPartialCellPositionsUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.geographic.map.LayerPartialCellPositionsUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LayerPartialCellPositionsUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); LayerPartialCellPositionsUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LayerPartialCellPositionsUtil.jclinitDone = true;
        LayerPartialCellPositionsUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: LayerPartialCellPositionsUtil | null = null;
    static get instance(): LayerPartialCellPositionsUtil | null {
        LayerPartialCellPositionsUtil.jclinit();
        return LayerPartialCellPositionsUtil.jv_instance;
    }
    static set instance(value: LayerPartialCellPositionsUtil | null) {
        LayerPartialCellPositionsUtil.jclinit();
        LayerPartialCellPositionsUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        LayerPartialCellPositionsUtil.jv_instance = new LayerPartialCellPositionsUtil().jinit_LayerPartialCellPositionsUtil_0();
    }

    jinit_LayerPartialCellPositionsUtil_0(): LayerPartialCellPositionsUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    getAll(geographicMapInterface: BasicGeographicMap | null, layerInterface: AllBinaryLayer | null, reusableList: BasicArrayList | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        reusableList!.clear(); if (JThrowable.pending !== null) return null;
        let topLeftGeographicMapCellPosition: GeographicMapCellPosition | null = geographicMapInterface!.getCellPositionAtXYNoThrow(layerInterface!.getXP(), layerInterface!.getYP()); if (JThrowable.pending !== null) return null;
        let topRightGeographicMapCellPosition: GeographicMapCellPosition | null = geographicMapInterface!.getCellPositionAtXYNoThrow(layerInterface!.getXP() + layerInterface!.getWidth(), layerInterface!.getYP()); if (JThrowable.pending !== null) return null;
        let bottomLeftGeographicMapCellPosition: GeographicMapCellPosition | null = geographicMapInterface!.getCellPositionAtXYNoThrow(layerInterface!.getXP(), layerInterface!.getYP() + layerInterface!.getHeight()); if (JThrowable.pending !== null) return null;
        let bottomRightGeographicMapCellPosition: GeographicMapCellPosition | null = geographicMapInterface!.getCellPositionAtXYNoThrow(layerInterface!.getXP() + layerInterface!.getWidth(), layerInterface!.getYP() + layerInterface!.getHeight()); if (JThrowable.pending !== null) return null;
        if (topLeftGeographicMapCellPosition != SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION) {
            reusableList!.add(topLeftGeographicMapCellPosition); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        if (topRightGeographicMapCellPosition != SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION && topLeftGeographicMapCellPosition != topRightGeographicMapCellPosition) {
            reusableList!.add(topRightGeographicMapCellPosition); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        if (bottomLeftGeographicMapCellPosition != SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION && !reusableList!.contains(bottomLeftGeographicMapCellPosition)) { if (JThrowable.pending !== null) return null;
            reusableList!.add(bottomLeftGeographicMapCellPosition); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        if (bottomRightGeographicMapCellPosition != SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION && !reusableList!.contains(bottomRightGeographicMapCellPosition)) { if (JThrowable.pending !== null) return null;
            reusableList!.add(bottomRightGeographicMapCellPosition); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return reusableList;
    }
    

    getAllDXY(geographicMapInterface: BasicGeographicMap | null, layerInterface: AllBinaryLayer | null, dx: i32, dy: i32, reusableList: BasicArrayList | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        reusableList!.clear(); if (JThrowable.pending !== null) return null;
        let topLeftGeographicMapCellPosition: GeographicMapCellPosition | null = geographicMapInterface!.getCellPositionAtXYNoThrow(layerInterface!.getXP() + dx, layerInterface!.getYP() + dy); if (JThrowable.pending !== null) return null;
        let topRightGeographicMapCellPosition: GeographicMapCellPosition | null = geographicMapInterface!.getCellPositionAtXYNoThrow(layerInterface!.getXP() + layerInterface!.getWidth() + dx, layerInterface!.getYP() + dy); if (JThrowable.pending !== null) return null;
        let bottomLeftGeographicMapCellPosition: GeographicMapCellPosition | null = geographicMapInterface!.getCellPositionAtXYNoThrow(layerInterface!.getXP() + dx, layerInterface!.getYP() + layerInterface!.getHeight() + dy); if (JThrowable.pending !== null) return null;
        let bottomRightGeographicMapCellPosition: GeographicMapCellPosition | null = geographicMapInterface!.getCellPositionAtXYNoThrow(layerInterface!.getXP() + layerInterface!.getWidth() + dx, layerInterface!.getYP() + layerInterface!.getHeight() + dy); if (JThrowable.pending !== null) return null;
        if (topLeftGeographicMapCellPosition != SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION) {
            reusableList!.add(topLeftGeographicMapCellPosition); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        if (topRightGeographicMapCellPosition != SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION && topLeftGeographicMapCellPosition != topRightGeographicMapCellPosition) {
            reusableList!.add(topRightGeographicMapCellPosition); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        if (bottomLeftGeographicMapCellPosition != SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION && !reusableList!.contains(bottomLeftGeographicMapCellPosition)) { if (JThrowable.pending !== null) return null;
            reusableList!.add(bottomLeftGeographicMapCellPosition); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        if (bottomRightGeographicMapCellPosition != SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION && !reusableList!.contains(bottomRightGeographicMapCellPosition)) { if (JThrowable.pending !== null) return null;
            reusableList!.add(bottomRightGeographicMapCellPosition); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return reusableList;
    }
    

    static getInstance(): LayerPartialCellPositionsUtil | null {
        return LayerPartialCellPositionsUtil.instance;
    }
}

