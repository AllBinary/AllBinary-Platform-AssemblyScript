/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2006 AllBinary 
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
// package org.allbinary.game.layer.waypoint
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.game.layer.PathFindingLayerInterface
// import org.allbinary.game.layer.RTSLayerEvent
// import org.allbinary.game.layer.building.event.BuildingEventListenerInterface
// import org.allbinary.game.layer.special.CollidableDestroyableDamageableLayer
// import org.allbinary.game.layer.unit.UnitWaypointBehavior
// import org.allbinary.game.media.graphics.geography.map.racetrack.PathFindingInfoFactory
// import org.allbinary.logic.communication.log.ForcedLogUtil
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventStrings
// import org.allbinary.media.audio.Sound
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCellTypeFactory
// import org.allbinary.media.graphics.geography.map.GeographicMapCompositeInterface
// import org.allbinary.media.graphics.geography.map.racetrack.CustomMapGenerator
// import org.allbinary.media.graphics.geography.map.racetrack.RaceTrackGeographicMap
// import org.allbinary.media.graphics.geography.pathfinding.PathFindingInfo
// import org.allbinary.media.graphics.geography.pathfinding.PathGenerator
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListUtil

@global export class NoCacheWaypoint extends WaypointBase implements BuildingEventListenerInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.waypoint.NoCacheWaypoint";
    }
    ownerLayer: PathFindingLayerInterface | null = null;

    jfields_NoCacheWaypoint(): void {
    
    }
    

    jinit_NoCacheWaypoint_2(ownerLayer: PathFindingLayerInterface | null, sound: Sound | null): NoCacheWaypoint {
        if (JThrowable.pending !== null) return this;
        super.jinit_WaypointBase_1(sound);
        this.jfields_NoCacheWaypoint();
        this.ownerLayer = ownerLayer;
        return this;
    }
    

    setAllBinaryGameLayerManager(allBinaryGameLayerManager: AllBinaryGameLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        super.setAllBinaryGameLayerManager(allBinaryGameLayerManager); if (JThrowable.pending !== null) return;
    }
    

    releaseCachedPaths(): void {
    }
    

    getPathsListFromCacheOnly(geographicMapCellPosition: GeographicMapCellPosition | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        return jnp<BasicArrayListUtil | null>(BasicArrayListUtil.getInstance()).getImmutableInstance();
    }
    

    getPathsListRunnable(geographicMapCellPosition: GeographicMapCellPosition | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        return this.createPaths(geographicMapCellPosition);
    }
    

    getEndGeographicMapCellPosition(startGeographicMapCellPosition: GeographicMapCellPosition | null): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        let endList: BasicArrayList | null = this.ownerLayer!.getEndGeographicMapCellPositionList(); if (JThrowable.pending !== null) return null;
        let endGeographicMapCellPosition: GeographicMapCellPosition | null = changetype<GeographicMapCellPosition | null>(jnp<BasicArrayListUtil | null>(BasicArrayListUtil.getInstance()).getRandom(endList)); if (JThrowable.pending !== null) return null;
        if (startGeographicMapCellPosition == endGeographicMapCellPosition) {
            for (let index: i32 = endList!.size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
                { const jt = changetype<GeographicMapCellPosition | null>(endList!.get(index)); if (JThrowable.pending !== null) return null; endGeographicMapCellPosition = jt; }; if (JThrowable.pending !== null) return null;
                if (startGeographicMapCellPosition != endGeographicMapCellPosition) {
                    break;
                }
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return endGeographicMapCellPosition;
    }
    

    createPaths(startGeographicMapCellPosition: GeographicMapCellPosition | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let endGeographicMapCellPosition: GeographicMapCellPosition | null = this.getEndGeographicMapCellPosition(startGeographicMapCellPosition); if (JThrowable.pending !== null) return null;
        if (endGeographicMapCellPosition == null) {
            return jnp<BasicArrayListUtil | null>(BasicArrayListUtil.getInstance()).getImmutableInstance();
        } if (JThrowable.pending !== null) return null;
        if (startGeographicMapCellPosition == endGeographicMapCellPosition) {
            if (this.ownerLayer!.shouldHandleStartSameAsEnd()) { if (JThrowable.pending !== null) return null;
                return jnp<BasicArrayListUtil | null>(BasicArrayListUtil.getInstance()).getImmutableInstance();
            } else { if (JThrowable.pending !== null) return null;
                { JThrowable.raise(new JException().jinit_JException_1(jstr("Start should not be End: ") + jstr(endGeographicMapCellPosition))); return null; }
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(this.allBinaryGameLayerManagerP);
        let geographicMapInterface: BasicGeographicMap | null = JArrays.get(geographicMapCompositeInterface!.getGeographicMapInterface(), 0); if (JThrowable.pending !== null) return null;
        let raceTrackGeographicMap: RaceTrackGeographicMap | null = changetype<RaceTrackGeographicMap | null>(geographicMapInterface);
        let raceTrackGeographicMapCellTypeFactory: GeographicMapCellTypeFactory | null = raceTrackGeographicMap!.getGeographicMapCellTypeFactory(); if (JThrowable.pending !== null) return null;
        let customMapGenerator: CustomMapGenerator | null = changetype<CustomMapGenerator | null>(raceTrackGeographicMap!.getCustomMapGenerator()); if (JThrowable.pending !== null) return null;
        customMapGenerator!.copyMapIntoCustomMap(); if (JThrowable.pending !== null) return null;
        let customMapArray: StaticArray<StaticArray<i32> | null> | null = customMapGenerator!.getCustomMapArray(); if (JThrowable.pending !== null) return null;
        JArrays.put(JArrays.get(customMapArray, startGeographicMapCellPosition!.getRow()), startGeographicMapCellPosition!.getColumn(), raceTrackGeographicMapCellTypeFactory!.getStartType()); if (JThrowable.pending !== null) return null;
        JArrays.put(JArrays.get(customMapArray, endGeographicMapCellPosition!.getRow()), endGeographicMapCellPosition!.getColumn(), raceTrackGeographicMapCellTypeFactory!.getEndType()); if (JThrowable.pending !== null) return null;
        let pathFindingInfo: PathFindingInfo | null = jnp<PathFindingInfoFactory | null>(PathFindingInfoFactory.getInstance()).getInstancePathFindingInfo(raceTrackGeographicMap, customMapArray); if (JThrowable.pending !== null) return null;
        let list: BasicArrayList | null = jnp<PathGenerator | null>(PathGenerator.getInstance()).getInstanceNoCache(geographicMapInterface, pathFindingInfo, 2); if (JThrowable.pending !== null) return null;
        if (list!.size() < 1) { if (JThrowable.pending !== null) return null;
            { JThrowable.raise(new JException().jinit_JException_1("Path may have been cleared by clearing caching")); return null; }
        } if (JThrowable.pending !== null) return null;
        return list;
    }
    

    onEvent(eventObject: AllBinaryEventObject | null): void {
        if (JThrowable.pending !== null) return;
        ForcedLogUtil.log(jnp<EventStrings | null>(EventStrings.getInstance()).PERFORMANCE_MESSAGE, this); if (JThrowable.pending !== null) return;
    }
    

    onBuildingEvent(event: RTSLayerEvent | null): void {
    }
    

    reset(): void {
        if (JThrowable.pending !== null) return;
        jnp(this.getConnectedWaypointList()).clear(); if (JThrowable.pending !== null) return;
    }
    

    visit(unitLayer: PathFindingLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        if (JArrays.get(unitLayer!.getGroupInterface(), 0) != JArrays.get(this.ownerLayer!.getGroupInterface(), 0)) { if (JThrowable.pending !== null) return;
            return;
        } if (JThrowable.pending !== null) return;
        let size: i32 = jnp(this.getConnectedWaypointList()).size(); if (JThrowable.pending !== null) return;
        if (size > 0) {
            let unitWaypointBehavior: UnitWaypointBehavior | null = changetype<UnitWaypointBehavior | null>(unitLayer!.getWaypointBehavior()); if (JThrowable.pending !== null) return;
            while ((jnp(this.getConnectedWaypointList()).size() > 0) && JThrowable.pending === null) {
                let rtsLayer: CollidableDestroyableDamageableLayer | null = changetype<CollidableDestroyableDamageableLayer | null>(jnp(this.getConnectedWaypointList()).get(0)); if (JThrowable.pending !== null) return;
                if (rtsLayer!.isDestroyed()) { if (JThrowable.pending !== null) return;
                    jnp(this.getConnectedWaypointList()).remove(rtsLayer); if (JThrowable.pending !== null) return;
                } else { if (JThrowable.pending !== null) return;
                    unitLayer!.handleCost(this.ownerLayer); if (JThrowable.pending !== null) return;
                    unitWaypointBehavior!.insertWaypoint(0, rtsLayer); if (JThrowable.pending !== null) return;
                    break;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

