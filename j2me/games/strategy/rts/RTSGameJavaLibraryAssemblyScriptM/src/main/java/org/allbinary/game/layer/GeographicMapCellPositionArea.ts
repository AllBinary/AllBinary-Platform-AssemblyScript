/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2003 AllBinary 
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
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.CircularIndexUtil
// import org.allbinary.game.layer.geographic.map.LayerCoveringCellPositionsUtil
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.CellPositionsUtil
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.util.BasicArrayListS
// import org.allbinary.util.BasicArrayListUtil

@global export class GeographicMapCellPositionArea extends GeographicMapCellPositionAreaBase {

    jclassName(): string {
        return "org.allbinary.game.layer.GeographicMapCellPositionArea";
    }
    cellPositionsUtil: CellPositionsUtil | null = null;
    layerCoveringCellPositionsUtil: LayerCoveringCellPositionsUtil | null = null;
    reusableOccupyingGeographicMapCellPositionList: BasicArrayList | null = null;
    reusableSurroundingGeographicMapCellPositionList: BasicArrayList | null = null;
    surroundingCircularIndexUtil: CircularIndexUtil | null = null;
    layerInterface: AllBinaryLayer | null = null;
    LIST: BasicArrayList | null = null;
    occupyingGeographicMapCellPositionList: BasicArrayList | null = null;
    surroundingGeographicMapCellPositionList: BasicArrayList | null = null;

    jfields_GeographicMapCellPositionArea(): void {
    this.cellPositionsUtil = CellPositionsUtil.getInstance();
    this.layerCoveringCellPositionsUtil = LayerCoveringCellPositionsUtil.getInstance();
    this.reusableOccupyingGeographicMapCellPositionList = new BasicArrayListS().jinit_BasicArrayListS_1(4);
    this.reusableSurroundingGeographicMapCellPositionList = new BasicArrayListS().jinit_BasicArrayListS_1(12);
    this.surroundingCircularIndexUtil = CircularIndexUtil.createInstance(0);
    
    this.LIST = BasicArrayListUtil.getInstance()!.getImmutableInstance();
    this.occupyingGeographicMapCellPositionList = this.LIST;
    this.surroundingGeographicMapCellPositionList = this.LIST;
    }
    

    jinit_GeographicMapCellPositionArea_1(layerInterface: AllBinaryLayer | null): GeographicMapCellPositionArea {
        super.jinit_GeographicMapCellPositionAreaBase_0();
        this.jfields_GeographicMapCellPositionArea();
        this.layerInterface = layerInterface;
        return this;
    }
    

    update(geographicMapInterface: BasicGeographicMap | null): void {
        this.occupyingGeographicMapCellPositionList = this.layerCoveringCellPositionsUtil!.getAllXY(geographicMapInterface, this.layerInterface, this.layerInterface!.getXP(), this.layerInterface!.getYP(), this.reusableOccupyingGeographicMapCellPositionList); if (JThrowable.pending !== null) return;
        this.surroundingGeographicMapCellPositionList = this.cellPositionsUtil!.getAllSurrounding(geographicMapInterface, this.occupyingGeographicMapCellPositionList, this.reusableSurroundingGeographicMapCellPositionList); if (JThrowable.pending !== null) return;
        this.surroundingCircularIndexUtil!.setSize(this.surroundingGeographicMapCellPositionList!.size()); if (JThrowable.pending !== null) return;
    }
    

    getOccupyingGeographicMapCellPositionList(): BasicArrayList | null {
        return this.occupyingGeographicMapCellPositionList;
    }
    

    getSurroundingGeographicMapCellPositionList(): BasicArrayList | null {
        return this.surroundingGeographicMapCellPositionList;
    }
    

    getNextSurroundingGeographicMapCellPosition(): GeographicMapCellPosition | null {
        let geographicMapCellPosition: GeographicMapCellPosition | null = changetype<GeographicMapCellPosition | null>(this.surroundingGeographicMapCellPositionList!.get(this.surroundingCircularIndexUtil!.getIndex())); if (JThrowable.pending !== null) return null;
        this.surroundingCircularIndexUtil!.next(); if (JThrowable.pending !== null) return null;
        return geographicMapCellPosition;
    }
}

