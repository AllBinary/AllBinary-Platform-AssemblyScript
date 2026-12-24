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
// import org.allbinary.media.graphics.geography.map.CellPositionsUtil
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition

@global export class LayerCoveringCellPositionsUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.geographic.map.LayerCoveringCellPositionsUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LayerCoveringCellPositionsUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); LayerCoveringCellPositionsUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LayerCoveringCellPositionsUtil.jclinitDone = true;
        LayerCoveringCellPositionsUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: LayerCoveringCellPositionsUtil | null = null;
    static get instance(): LayerCoveringCellPositionsUtil | null {
        LayerCoveringCellPositionsUtil.jclinit();
        return LayerCoveringCellPositionsUtil.jv_instance;
    }
    static set instance(value: LayerCoveringCellPositionsUtil | null) {
        LayerCoveringCellPositionsUtil.jclinit();
        LayerCoveringCellPositionsUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        LayerCoveringCellPositionsUtil.jv_instance = new LayerCoveringCellPositionsUtil().jinit_LayerCoveringCellPositionsUtil_0();
    }
    cellPositionsUtil: CellPositionsUtil | null = null;

    jfields_LayerCoveringCellPositionsUtil(): void {
    this.cellPositionsUtil = CellPositionsUtil.getInstance();
    }

    jinit_LayerCoveringCellPositionsUtil_0(): LayerCoveringCellPositionsUtil {
        super.jinit_JObject_0();
        this.jfields_LayerCoveringCellPositionsUtil();
        return this;
    }
    

    static getInstance(): LayerCoveringCellPositionsUtil | null {
        return LayerCoveringCellPositionsUtil.instance;
    }
    

    getAllXY(geographicMapInterface: BasicGeographicMap | null, layerInterface: AllBinaryLayer | null, x: i32, y: i32, reusableList: BasicArrayList | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let topLeftGeographicMapCellPosition: GeographicMapCellPosition | null = geographicMapInterface!.getCellPositionAtXY(x, y); if (JThrowable.pending !== null) return null;
        return this.getAll(geographicMapInterface, topLeftGeographicMapCellPosition, layerInterface, reusableList);
    }
    

    getAll(geographicMapInterface: BasicGeographicMap | null, topLeftGeographicMapCellPosition: GeographicMapCellPosition | null, layerInterface: AllBinaryLayer | null, reusableList: BasicArrayList | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        reusableList!.clear(); if (JThrowable.pending !== null) return null;
        let columns: i32 = jidiv(<i32>(layerInterface!.getWidth()), <i32>(jnp<AllBinaryTiledLayer | null>(geographicMapInterface!.getAllBinaryTiledLayer()).getCellWidth())); if (JThrowable.pending !== null) return null;
        let rows: i32 = jidiv(<i32>(layerInterface!.getHeight()), <i32>(jnp<AllBinaryTiledLayer | null>(geographicMapInterface!.getAllBinaryTiledLayer()).getCellHeight())); if (JThrowable.pending !== null) return null;
        if (columns == 0) {
            columns = 1;
        }
        if (rows == 0) {
            rows = 1;
        }
        return this.cellPositionsUtil!.getAll(geographicMapInterface, topLeftGeographicMapCellPosition, columns, rows, reusableList);
    }
}

