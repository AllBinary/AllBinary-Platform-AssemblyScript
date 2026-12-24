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
// import org.allbinary.game.identification.GroupCommonFactory
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.direction.Direction
// import org.allbinary.direction.DirectionFactory
// import org.allbinary.game.identification.BasicGroupFactory
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.game.layer.geographic.map.LayerCoveringCellPositionsUtil
// import org.allbinary.graphics.GPoint
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.logic.StdUtil
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.BasicGeographicMapCellPositionFactory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCellType
// import org.allbinary.media.graphics.geography.map.GeographicMapDirectionUtil
// import org.allbinary.media.graphics.geography.map.SimpleGeographicMapCellPositionFactory
// import org.allbinary.media.graphics.geography.map.drop.DropCellPositionGeneratorInterface
// import org.allbinary.media.graphics.geography.map.drop.DropCellPositionHistory
// import org.allbinary.media.graphics.geography.map.racetrack.BaseRaceTrackGeographicMap
// import org.allbinary.media.graphics.geography.map.racetrack.RaceTrackGeographicMapCellType
// import org.allbinary.media.graphics.geography.map.racetrack.RaceTrackGeographicMapCellTypeFactory
// import org.allbinary.util.ABHashtable

@global export class RaceTrackAdjacentDropCellPositionGenerator extends RaceTrackDropCellPositionGenerator {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.drop.RaceTrackAdjacentDropCellPositionGenerator";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RaceTrackAdjacentDropCellPositionGenerator.jclinitDone) return;
        const jsaved = JThrowable.take(); RaceTrackAdjacentDropCellPositionGenerator.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RaceTrackAdjacentDropCellPositionGenerator.jclinitDone = true;
        RaceTrackAdjacentDropCellPositionGenerator.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: RaceTrackAdjacentDropCellPositionGenerator | null = null;
    static get SINGLETON(): RaceTrackAdjacentDropCellPositionGenerator | null {
        RaceTrackAdjacentDropCellPositionGenerator.jclinit();
        return RaceTrackAdjacentDropCellPositionGenerator.jv_SINGLETON;
    }
    static set SINGLETON(value: RaceTrackAdjacentDropCellPositionGenerator | null) {
        RaceTrackAdjacentDropCellPositionGenerator.jclinit();
        RaceTrackAdjacentDropCellPositionGenerator.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        RaceTrackAdjacentDropCellPositionGenerator.jv_SINGLETON = new RaceTrackAdjacentDropCellPositionGenerator().jinit_RaceTrackAdjacentDropCellPositionGenerator_0();
    }
    layerCoveringCellPositionsUtil: LayerCoveringCellPositionsUtil | null = null;
    groupCommonFactory: GroupCommonFactory | null = null;
    surroundingCellPositions: StaticArray<GeographicMapCellPosition | null> | null = null;
    hashtable: ABHashtable | null = null;
    geographicMapDirectionUtil: GeographicMapDirectionUtil | null = null;

    jfields_RaceTrackAdjacentDropCellPositionGenerator(): void {
    this.layerCoveringCellPositionsUtil = LayerCoveringCellPositionsUtil.getInstance();
    this.groupCommonFactory = GroupCommonFactory.getInstance();
    this.surroundingCellPositions = new StaticArray<GeographicMapCellPosition | null>(4);
    this.hashtable = jnp<StdUtil | null>(StdUtil.getInstance()).createHashtable();
    this.geographicMapDirectionUtil = GeographicMapDirectionUtil.getInstance();
    }
    

    static getInstance(): DropCellPositionGeneratorInterface | null {
        return RaceTrackAdjacentDropCellPositionGenerator.SINGLETON;
    }
    

    jinit_RaceTrackAdjacentDropCellPositionGenerator_0(): RaceTrackAdjacentDropCellPositionGenerator {
        if (JThrowable.pending !== null) return this;
        super.jinit_RaceTrackDropCellPositionGenerator_0();
        this.jfields_RaceTrackAdjacentDropCellPositionGenerator();
        return this;
    }
    

    getFirstNonRoadAdjacentCellPosition(column: i32, row: i32): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        let nonRoadGeographicMapCellPosition: GeographicMapCellPosition | null = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
        let geographicMapCellPositionFactory: BasicGeographicMapCellPositionFactory | null = this.raceTrackGeographicMap!.getGeographicMapCellPositionFactory(); if (JThrowable.pending !== null) return null;
        JArrays.put(this.surroundingCellPositions, 0, geographicMapCellPositionFactory!.getAt(column, row - 1)); if (JThrowable.pending !== null) return null;
        JArrays.put(this.surroundingCellPositions, 1, geographicMapCellPositionFactory!.getAt(column, row + 1)); if (JThrowable.pending !== null) return null;
        JArrays.put(this.surroundingCellPositions, 2, geographicMapCellPositionFactory!.getAt(column - 1, row)); if (JThrowable.pending !== null) return null;
        JArrays.put(this.surroundingCellPositions, 3, geographicMapCellPositionFactory!.getAt(column + 1, row)); if (JThrowable.pending !== null) return null;
        let baseRaceTrackGeographicMap: BaseRaceTrackGeographicMap | null = changetype<BaseRaceTrackGeographicMap | null>(this.raceTrackGeographicMap);
        let raceTrackGeographicMapCellTypeFactory: RaceTrackGeographicMapCellTypeFactory | null = changetype<RaceTrackGeographicMapCellTypeFactory | null>(baseRaceTrackGeographicMap!.getGeographicMapCellTypeFactory()); if (JThrowable.pending !== null) return null;
        let geographicMapCellPosition: GeographicMapCellPosition | null = null;
        let raceTrackGeographicMapCellType: RaceTrackGeographicMapCellType | null = null;
        for (let index: i32 = this.surroundingCellPositions!.length; --index >= 0; ) {
            geographicMapCellPosition = JArrays.get(this.surroundingCellPositions, index); if (JThrowable.pending !== null) return null;
            { const jt = changetype<RaceTrackGeographicMapCellType | null>(this.raceTrackGeographicMap!.getCellTypeAt(geographicMapCellPosition)); if (JThrowable.pending !== null) return null; raceTrackGeographicMapCellType = jt; }; if (JThrowable.pending !== null) return null;
            if (!raceTrackGeographicMapCellTypeFactory!.isPath(raceTrackGeographicMapCellType)) { if (JThrowable.pending !== null) return null;
                nonRoadGeographicMapCellPosition = geographicMapCellPosition;
                break;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return nonRoadGeographicMapCellPosition;
    }
    

    update(allBinaryGameLayerManager: AllBinaryGameLayerManager | null, geographicMapInterface: BasicGeographicMap | null): void {
        if (JThrowable.pending !== null) return;
        this.hashtable!.put(AllBinaryGameLayerManager.ID, allBinaryGameLayerManager); if (JThrowable.pending !== null) return;
        super.update(allBinaryGameLayerManager, geographicMapInterface); if (JThrowable.pending !== null) return;
    }
    

    drop(allBinaryLayerManager: AllBinaryLayerManager | null, index: i32): void {
        if (JThrowable.pending !== null) return;
        let geographicMapCellPosition: GeographicMapCellPosition | null = changetype<GeographicMapCellPosition | null>(this.list!.get(index)); if (JThrowable.pending !== null) return;
        let randomGeographicMapCellPosition: GeographicMapCellPosition | null = this.getFirstNonRoadAdjacentCellPosition(geographicMapCellPosition!.getColumn(), geographicMapCellPosition!.getRow()); if (JThrowable.pending !== null) return;
        if (randomGeographicMapCellPosition == null) {
            return;
        }
        let dropCellPositionHistory: DropCellPositionHistory | null = DropCellPositionHistory.getInstance(); if (JThrowable.pending !== null) return;
        if (!dropCellPositionHistory!.isCellPositionWithDrop(geographicMapCellPosition)) { if (JThrowable.pending !== null) return;
            let direction: Direction | null = this.geographicMapDirectionUtil!.getDirectionFromCellPositionToAdjacentCellPosition(randomGeographicMapCellPosition, geographicMapCellPosition); if (JThrowable.pending !== null) return;
            let objectCanBeNull: Object | null = changetype<Object | null>(this.hashtable!.get(this.groupCommonFactory!.ID)); if (JThrowable.pending !== null) return;
            if (objectCanBeNull != null) {
            } else {
                this.hashtable!.put(this.groupCommonFactory!.ID, jnp<BasicGroupFactory | null>(BasicGroupFactory.getInstance()).NONE_ARRAY); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            this.hashtable!.put(jnp<DirectionFactory | null>(DirectionFactory.getInstance()).NAME, direction); if (JThrowable.pending !== null) return;
            let point: GPoint | null = randomGeographicMapCellPosition!.getPoint(); if (JThrowable.pending !== null) return;
            let x: i32 = point!.getX(); if (JThrowable.pending !== null) return;
            let y: i32 = point!.getY(); if (JThrowable.pending !== null) return;
            let z: i32 = point!.getZ(); if (JThrowable.pending !== null) return;
            let layerInterface: AllBinaryLayer | null = jnp<LayerInterfaceFactoryInterface | null>(jnp<RaceTrackAdjacentDropLayerFactory | null>(RaceTrackAdjacentDropLayerFactory.getInstance()).getRandomInstance()).getNextInstance(this.hashtable, x, y, z); if (JThrowable.pending !== null) return;
            let baseRaceTrackGeographicMap: BaseRaceTrackGeographicMap | null = changetype<BaseRaceTrackGeographicMap | null>(this.raceTrackGeographicMap);
            let list: BasicArrayList | null = this.layerCoveringCellPositionsUtil!.getAll(baseRaceTrackGeographicMap, randomGeographicMapCellPosition, layerInterface, new BasicArrayListD().jinit_BasicArrayListD_0()); if (JThrowable.pending !== null) return;
            if (dropCellPositionHistory!.anyCellPositionWithDrop(list)) { if (JThrowable.pending !== null) return;
                return;
            } if (JThrowable.pending !== null) return;
            let geographicMapCellType: GeographicMapCellType | null = null;
            for (let index2: i32 = list!.size(); (--index2 >= 0) && JThrowable.pending === null; ) {
                { const jt = this.raceTrackGeographicMap!.getCellTypeAt(changetype<GeographicMapCellPosition | null>(list!.get(index2))); if (JThrowable.pending !== null) return; geographicMapCellType = jt; }; if (JThrowable.pending !== null) return;
                if (this.raceTrackGeographicMapCellTypeFactory!.isPath(geographicMapCellType)) { if (JThrowable.pending !== null) return;
                    return;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            dropCellPositionHistory!.addAll(list, layerInterface); if (JThrowable.pending !== null) return;
            allBinaryLayerManager!.append(layerInterface); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

