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
// package org.allbinary.media.graphics.geography.map.racetrack
// import org.allbinary.string.CommonStrings
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPositionBaseFactory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPositionFactoryInterface
// import org.allbinary.media.graphics.geography.map.GeographicMapCellTypeFactory
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCellType

@global export class BaseRaceTrackGeographicMap extends BasicGeographicMap implements RaceTrackGeographicMapInterface {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.BaseRaceTrackGeographicMap";
    }
    logUtil: LogUtil | null = null;
    raceTrackInfo: RaceTrackInfo | null = null;
    raceTrackData: RaceTrackData | null = null;
    miniGeographicMap: BasicGeographicMap | null = null;

    jfields_BaseRaceTrackGeographicMap(): void {
    this.logUtil = LogUtil.getInstance();
    
    
    
    }
    

    jinit_BaseRaceTrackGeographicMap_7(raceTrackInfo: RaceTrackInfo | null, raceTrackData: RaceTrackData | null, tiledLayer: AllBinaryTiledLayer | null, miniGeographicMap: BasicGeographicMap | null, geographicMapCellPositionFactoryInterface: GeographicMapCellPositionFactoryInterface | null, geographicMapCellPositionBaseFactory: GeographicMapCellPositionBaseFactory | null, geographicMapCellTypeFactory: GeographicMapCellTypeFactory | null): BaseRaceTrackGeographicMap {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicGeographicMap_9(raceTrackInfo!.getId(), raceTrackInfo!.getName(), raceTrackData!.getCellTypeIdToGeographicMapCellTypeArray(), tiledLayer, raceTrackInfo!.getForegroundBasicColor(), raceTrackInfo!.getBackgroundBasicColor(), geographicMapCellPositionFactoryInterface, geographicMapCellPositionBaseFactory, geographicMapCellTypeFactory);
        this.jfields_BaseRaceTrackGeographicMap(); if (JThrowable.pending !== null) return this;
        this.raceTrackInfo = raceTrackInfo;
        this.raceTrackData = raceTrackData;
        this.miniGeographicMap = miniGeographicMap;
        let miniTiledLayer: AllBinaryTiledLayer | null = this.miniGeographicMap!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return this;
        if (miniTiledLayer!.getColumns() != jnp(this.getGeographicMapCellPositionFactory()).getColumns()) { if (JThrowable.pending !== null) return this;
            let error: string | null = JObject.jtoString(jnp(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append("RaceTrackMap has incorrect Mini Map columns: ")).appendint(miniTiledLayer!.getColumns())).append(" != ")).appendint(jnp(this.getGeographicMapCellPositionFactory()).getColumns())); if (JThrowable.pending !== null) return this;
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return this;
            this.logUtil!.putF(commonStrings!.EXCEPTION, this, commonStrings!.CONSTRUCTOR); if (JThrowable.pending !== null) return this;
            { JThrowable.raise(new JException().jinit_JException_1(error)); return this; }
        } if (JThrowable.pending !== null) return this;
        if (miniTiledLayer!.getRows() != jnp(this.getGeographicMapCellPositionFactory()).getRows()) { if (JThrowable.pending !== null) return this;
            let error: string | null = "RaceTrackMap has incorrect Mini Map rows";
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return this;
            this.logUtil!.putF(commonStrings!.EXCEPTION, this, commonStrings!.CONSTRUCTOR); if (JThrowable.pending !== null) return this;
            { JThrowable.raise(new JException().jinit_JException_1(error)); return this; }
        } if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getRaceTrackInfo(): RaceTrackInfo | null {
        return this.raceTrackInfo;
    }
    

    setRaceTrackInfo(aRaceTrackInfo: RaceTrackInfo | null): void {
        if (JThrowable.pending !== null) return;
        this.raceTrackInfo = aRaceTrackInfo;
    }
    

    setMiniBasicGeographicMap(miniBasicGeographicMap: BasicGeographicMap | null): void {
        if (JThrowable.pending !== null) return;
        this.miniGeographicMap = miniBasicGeographicMap;
    }
    

    getMiniBasicGeographicMap(): BasicGeographicMap | null {
        return this.miniGeographicMap;
    }
    

    getRaceTrackData(): RaceTrackData | null {
        return this.raceTrackData;
    }
    

    setRaceTrackData(raceTrackData: RaceTrackData | null): void {
        if (JThrowable.pending !== null) return;
        this.raceTrackData = raceTrackData;
    }
    

    getId(): JInteger | null {
        if (JThrowable.pending !== null) return null;
        return super.getId();
    }
    

    getName(): string | null {
        if (JThrowable.pending !== null) return null;
        return super.getName();
    }
    

    reset(): void {
        if (JThrowable.pending !== null) return;
        super.reset(); if (JThrowable.pending !== null) return;
    }
    

    getAllBinaryTiledLayer(): AllBinaryTiledLayer | null {
        if (JThrowable.pending !== null) return null;
        return super.getAllBinaryTiledLayer();
    }
    

    getCellTypeFromMapCellTypeInt(cellTypeId: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        return super.getCellTypeFromMapCellTypeInt(cellTypeId);
    }
    

    getCellTypeAt(cellPosition: GeographicMapCellPosition | null): GeographicMapCellType | null {
        if (JThrowable.pending !== null) return null;
        return super.getCellTypeAt(cellPosition);
    }
    

    getForegroundBasicColor(): BasicColor | null {
        if (JThrowable.pending !== null) return null;
        return super.getForegroundBasicColor();
    }
    

    getBackgroundBasicColor(): BasicColor | null {
        if (JThrowable.pending !== null) return null;
        return super.getBackgroundBasicColor();
    }
}

