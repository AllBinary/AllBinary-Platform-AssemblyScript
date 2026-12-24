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
// package org.allbinary.media.graphics.geography.map.racetrack.drop
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.util.BasicArrayListUtil
// import org.allbinary.string.CommonStrings
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellHistory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCellTypeFactory
// import org.allbinary.media.graphics.geography.map.drop.BaseDropCellPositionGenerator
// import org.allbinary.media.graphics.geography.map.racetrack.BaseRaceTrackGeographicMap
// import org.allbinary.media.graphics.geography.map.racetrack.NullRaceTrackGeographicMap
// import org.allbinary.media.graphics.geography.map.racetrack.RaceTrackGeographicMapCellType
// import org.allbinary.media.graphics.geography.map.racetrack.RaceTrackGeographicMapCellTypeFactory
// import org.allbinary.media.graphics.geography.map.racetrack.RaceTrackGeographicMapInterface
// import org.allbinary.media.graphics.geography.map.racetrack.RaceTrackRoadsGeographicMapCellHistoryFactory
// import org.allbinary.time.GameTickTimeDelayHelperFactory
// import org.allbinary.time.TimeDelayHelper

@global export class RaceTrackDropCellPositionGenerator extends BaseDropCellPositionGenerator {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.drop.RaceTrackDropCellPositionGenerator";
    }
    list: BasicArrayList | null = null;
    timeDelayHelper: TimeDelayHelper | null = null;
    STRAIGHTAWAY: i32 = 0;
    raceTrackGeographicMap: RaceTrackGeographicMapInterface | null = null;
    raceTrackGeographicMapCellTypeFactory: GeographicMapCellTypeFactory | null = null;
    basicArrayListUtil: BasicArrayListUtil | null = null;

    jfields_RaceTrackDropCellPositionGenerator(): void {
    this.list = new BasicArrayListD().jinit_BasicArrayListD_0();
    
    this.STRAIGHTAWAY = 4;
    this.raceTrackGeographicMap = NullRaceTrackGeographicMap.NULL_RACE_TRACK_GEOGRAPHIC_MAP;
    this.raceTrackGeographicMapCellTypeFactory = GeographicMapCellTypeFactory.getInstance();
    this.basicArrayListUtil = BasicArrayListUtil.getInstance();
    }
    

    jinit_RaceTrackDropCellPositionGenerator_0(): RaceTrackDropCellPositionGenerator {
        if (JThrowable.pending !== null) return this;
        super.jinit_BaseDropCellPositionGenerator_0();
        this.jfields_RaceTrackDropCellPositionGenerator();
        { const jt = new TimeDelayHelper().jinit_TimeDelayHelper_1(10000); if (JThrowable.pending !== null) return this; this.timeDelayHelper = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    init(): void {
        if (JThrowable.pending !== null) return;
        this.list!.clear(); if (JThrowable.pending !== null) return;
    }
    

    isDropAllowedAt(geographicMapCellPosition: GeographicMapCellPosition | null): bool {
        if (JThrowable.pending !== null) return false;
        let raceTrackGeographicMapCellType: RaceTrackGeographicMapCellType | null = changetype<RaceTrackGeographicMapCellType | null>(this.raceTrackGeographicMap!.getCellTypeAt(geographicMapCellPosition)); if (JThrowable.pending !== null) return false;
        let raceTrackGeographicMapCellTypeFactory: RaceTrackGeographicMapCellTypeFactory | null = changetype<RaceTrackGeographicMapCellTypeFactory | null>(this.raceTrackGeographicMapCellTypeFactory);
        if (raceTrackGeographicMapCellType == raceTrackGeographicMapCellTypeFactory!.HORIZONTAL_STRAIGHT_ROAD_CELL_TYPE || raceTrackGeographicMapCellType == raceTrackGeographicMapCellTypeFactory!.VERTICAL_STRAIGHT_ROAD_CELL_TYPE) {
            return true;
        }
        return false;
    }
    

    update(allBinaryGameLayerManager: AllBinaryGameLayerManager | null, geographicMapInterface: BasicGeographicMap | null): void {
        if (JThrowable.pending !== null) return;
        this.init(); if (JThrowable.pending !== null) return;
        let baseRaceTrackGeographicMap: BaseRaceTrackGeographicMap | null = changetype<BaseRaceTrackGeographicMap | null>(geographicMapInterface);
        this.raceTrackGeographicMap = baseRaceTrackGeographicMap;
        { const jt = changetype<RaceTrackGeographicMapCellTypeFactory | null>(baseRaceTrackGeographicMap!.getGeographicMapCellTypeFactory()); if (JThrowable.pending !== null) return; this.raceTrackGeographicMapCellTypeFactory = jt; }; if (JThrowable.pending !== null) return;
        let roadGeographicMapCellHistory: GeographicMapCellHistory | null = RaceTrackRoadsGeographicMapCellHistoryFactory.getInstance(); if (JThrowable.pending !== null) return;
        let trackedList: BasicArrayList | null = roadGeographicMapCellHistory!.getTracked(); if (JThrowable.pending !== null) return;
        let geographicMapCellPosition: GeographicMapCellPosition | null = null;
        let lastIndex: i32 = trackedList!.size() - 1; if (JThrowable.pending !== null) return;
        let total: i32 = 0;
        let ahead: i32 = 0;
        for (let index: i32 = lastIndex; index > 0; index--) {
            { const jt = changetype<GeographicMapCellPosition | null>(trackedList!.get(index)); if (JThrowable.pending !== null) return; geographicMapCellPosition = jt; }; if (JThrowable.pending !== null) return;
            total = 0;
            ahead = index;
            while ((this.isDropAllowedAt(changetype<GeographicMapCellPosition | null>(trackedList!.get(ahead)))) && JThrowable.pending === null) {
                total++;
                if (total > this.STRAIGHTAWAY) {
                    this.list!.add(geographicMapCellPosition); if (JThrowable.pending !== null) return;
                    break;
                } if (JThrowable.pending !== null) return;
                ahead++;
                if (ahead > lastIndex) {
                    break;
                }
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        let size: i32 = this.list!.size(); if (JThrowable.pending !== null) return;
        for (let index: i32 = size - 1; index >= 0; index--) {
            this.drop(allBinaryGameLayerManager, index); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    processTick(allBinaryLayerManager: AllBinaryLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        if (this.timeDelayHelper!.isTime(jnp<GameTickTimeDelayHelper | null>(GameTickTimeDelayHelperFactory.getInstance()).startTime)) { if (JThrowable.pending !== null) return;
            let index: i32 = this.basicArrayListUtil!.getRandomIndex(this.list); if (JThrowable.pending !== null) return;
            this.drop(allBinaryLayerManager, index); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    drop(allBinaryLayerManager: AllBinaryLayerManager | null, index: i32): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JException().jinit_JException_1(jnp<CommonStrings | null>(CommonStrings.getInstance()).NOT_IMPLEMENTED)); return; }
    }
}

