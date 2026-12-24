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
// package org.allbinary.game.layer.unit
// import javax.microedition.lcdui.Canvas
// import org.allbinary.game.layer.SteeringVisitor
// import org.allbinary.game.layer.AdvancedRTSGameLayer
// import org.allbinary.game.layer.CollidableCompositeLayer
// import org.allbinary.game.layer.CollidableRTSBehavior
// import org.allbinary.util.BasicArrayList
// import org.allbinary.game.input.event.GameKeyEventFactory
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.game.layer.TiledLayerUtil
// import org.allbinary.game.layer.geographic.map.LayerPartialCellPositionsUtil
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.java.bool.BooleanFactory
// import org.allbinary.math.AngleInfo
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCompositeInterface
// import org.allbinary.media.graphics.geography.map.drop.DropCellPositionHistory
// import org.allbinary.string.CommonStrings

@global export class CollidableUnitBehavior extends CollidableRTSBehavior {

    jclassName(): string {
        return "org.allbinary.game.layer.unit.CollidableUnitBehavior";
    }
    layerPartialCellPositionsUtil: LayerPartialCellPositionsUtil | null = null;
    simpleSteeringVisitor: SimpleSteeringVisitor | null = null;

    jfields_CollidableUnitBehavior(): void {
    this.layerPartialCellPositionsUtil = LayerPartialCellPositionsUtil.getInstance();
    this.simpleSteeringVisitor = new SimpleSteeringVisitor().jwithOuter_SimpleSteeringVisitor(this).jinit_SimpleSteeringVisitor_0();
    }
    

    jinit_CollidableUnitBehavior_1(collidable: bool): CollidableUnitBehavior {
        if (JThrowable.pending !== null) return this;
        super.jinit_CollidableRTSBehavior_1(collidable);
        this.jfields_CollidableUnitBehavior();
        return this;
    }
    

    collideNone(ownerLayer: CollidableCompositeLayer | null, collidableInterfaceCompositeInterface: CollidableCompositeLayer | null): void {
        if (JThrowable.pending !== null) return;
        this.chase(ownerLayer, collidableInterfaceCompositeInterface); if (JThrowable.pending !== null) return;
        let rtsLayer: AdvancedRTSGameLayer | null = changetype<AdvancedRTSGameLayer | null>(collidableInterfaceCompositeInterface);
        if (rtsLayer!.getType() == UnitLayer.getStaticType()) { if (JThrowable.pending !== null) return;
            this.collideUnit(ownerLayer, changetype<UnitLayer | null>(rtsLayer)); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    steer(ownerLayer: CollidableCompositeLayer | null, collidableInterfaceCompositeInterface: CollidableCompositeLayer | null): bool {
        if (JThrowable.pending !== null) return false;
        let ownerUnitLayer: UnitLayer | null = changetype<UnitLayer | null>(ownerLayer);
        let unitLayer: UnitLayer | null = changetype<UnitLayer | null>(collidableInterfaceCompositeInterface);
        let angleInfo2: AngleInfo | null = jnp(unitLayer!.getRotationAnimationInterface()).getAngleInfoP(); if (JThrowable.pending !== null) return false;
        let angleInfo: AngleInfo | null = jnp(ownerUnitLayer!.getRotationAnimationInterface()).getAngleInfoP(); if (JThrowable.pending !== null) return false;
        let angle: i32 = (<i32>(angleInfo!.getAngle())) - angleInfo2!.getAngle(); if (JThrowable.pending !== null) return false;
        if (angle < 90 || angle > 270) {
            return true;
        } else if (angle >= 90 || angle <= 270) {
            jnp(ownerUnitLayer!.getGameKeyEventList()).add(jnp<GameKeyEventFactory | null>(GameKeyEventFactory.getInstance()).getInstanceForKey(ownerUnitLayer, Canvas.RIGHT)); if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        { JThrowable.raise(new JException().jinit_JException_1("Error")); return false; }
        return false;
    }
    

    chase(ownerLayer: CollidableCompositeLayer | null, collidableInterfaceCompositeInterface: CollidableCompositeLayer | null): void {
        if (JThrowable.pending !== null) return;
        let rtsLayer: AdvancedRTSGameLayer | null = changetype<AdvancedRTSGameLayer | null>(collidableInterfaceCompositeInterface);
        if (rtsLayer!.getType() == UnitLayer.getStaticType()) { if (JThrowable.pending !== null) return;
            if (!jnp(this.simpleSteeringVisitor!.getList()).contains(collidableInterfaceCompositeInterface)) { if (JThrowable.pending !== null) return;
                jnp(this.simpleSteeringVisitor!.getList()).add(collidableInterfaceCompositeInterface); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            let ownerUnitLayer: UnitLayer | null = changetype<UnitLayer | null>(ownerLayer);
            let list: BasicArrayList | null = jnp<UnitWaypointBehavior | null>(ownerUnitLayer!.getUnitWaypointBehavior()).getSteeringVisitorList(); if (JThrowable.pending !== null) return;
            if (!list!.contains(this.simpleSteeringVisitor)) { if (JThrowable.pending !== null) return;
                list!.add(this.simpleSteeringVisitor); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    collideUnit(ownerLayer: CollidableCompositeLayer | null, unitLayer: UnitLayer | null): void {
        if (JThrowable.pending !== null) return;
        let ownerUnitLayer: UnitLayer | null = changetype<UnitLayer | null>(ownerLayer);
        let partialPositionList: BasicArrayList | null = UnitLayer.getPartialpositionlist(); if (JThrowable.pending !== null) return;
        let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(ownerUnitLayer!.allBinaryGameLayerManagerP);
        let geographicMapInterface: BasicGeographicMap | null = JArrays.get(geographicMapCompositeInterface!.getGeographicMapInterface(), 0); if (JThrowable.pending !== null) return;
        let basicGeographicMap: BasicGeographicMap | null = geographicMapInterface;
        let dropCellPositionHistory: DropCellPositionHistory | null = DropCellPositionHistory.getInstance(); if (JThrowable.pending !== null) return;
        let tiledLayerUtil: TiledLayerUtil | null = TiledLayerUtil.getInstance(); if (JThrowable.pending !== null) return;
        let tiledLayer: AllBinaryTiledLayer | null = basicGeographicMap!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return;
        if (ownerLayer!.getXP() < unitLayer!.getXP() && ownerLayer!.getX2() > unitLayer!.getXP()) { if (JThrowable.pending !== null) return;
            let diff: i32 = ownerLayer!.getWidth() + 1; if (JThrowable.pending !== null) return;
            this.layerPartialCellPositionsUtil!.getAllDXY(basicGeographicMap, ownerLayer, -diff, 0, partialPositionList); if (JThrowable.pending !== null) return;
            if (!dropCellPositionHistory!.anyCellPositionWithDrop(partialPositionList)) { if (JThrowable.pending !== null) return;
                let x: i32 = unitLayer!.getXP() - diff; if (JThrowable.pending !== null) return;
                let y: i32 = ownerLayer!.getYP(); if (JThrowable.pending !== null) return;
                { const jt = tiledLayerUtil!.keepOnMapX(tiledLayer, x, ownerLayer!.getWidth()); if (JThrowable.pending !== null) return; x = jt; }; if (JThrowable.pending !== null) return;
                { const jt = tiledLayerUtil!.keepOnMapY(tiledLayer, y, ownerLayer!.getHeight()); if (JThrowable.pending !== null) return; y = jt; }; if (JThrowable.pending !== null) return;
                ownerLayer!.setPosition(x, y, ownerLayer!.getZP()); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            this.layerPartialCellPositionsUtil!.getAllDXY(basicGeographicMap, unitLayer, diff, 0, partialPositionList); if (JThrowable.pending !== null) return;
            if (!dropCellPositionHistory!.anyCellPositionWithDrop(partialPositionList)) { if (JThrowable.pending !== null) return;
                let x: i32 = unitLayer!.getXP() + diff; if (JThrowable.pending !== null) return;
                let y: i32 = unitLayer!.getYP(); if (JThrowable.pending !== null) return;
                { const jt = tiledLayerUtil!.keepOnMapX(tiledLayer, x, unitLayer!.getWidth()); if (JThrowable.pending !== null) return; x = jt; }; if (JThrowable.pending !== null) return;
                { const jt = tiledLayerUtil!.keepOnMapY(tiledLayer, y, unitLayer!.getHeight()); if (JThrowable.pending !== null) return; y = jt; }; if (JThrowable.pending !== null) return;
                unitLayer!.setPosition(x, y, unitLayer!.getZP()); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        if (ownerLayer!.getYP() < unitLayer!.getYP() && ownerLayer!.getY2() > unitLayer!.getYP()) { if (JThrowable.pending !== null) return;
            let diff: i32 = ownerLayer!.getHeight() + 1; if (JThrowable.pending !== null) return;
            this.layerPartialCellPositionsUtil!.getAllDXY(basicGeographicMap, ownerLayer, 0, -diff, partialPositionList); if (JThrowable.pending !== null) return;
            if (!dropCellPositionHistory!.anyCellPositionWithDrop(partialPositionList)) { if (JThrowable.pending !== null) return;
                let x: i32 = ownerLayer!.getXP(); if (JThrowable.pending !== null) return;
                let y: i32 = unitLayer!.getYP() - diff; if (JThrowable.pending !== null) return;
                { const jt = tiledLayerUtil!.keepOnMapX(tiledLayer, x, ownerLayer!.getWidth()); if (JThrowable.pending !== null) return; x = jt; }; if (JThrowable.pending !== null) return;
                { const jt = tiledLayerUtil!.keepOnMapY(tiledLayer, y, ownerLayer!.getHeight()); if (JThrowable.pending !== null) return; y = jt; }; if (JThrowable.pending !== null) return;
                ownerLayer!.setPosition(x, y, ownerLayer!.getZP()); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            this.layerPartialCellPositionsUtil!.getAllDXY(basicGeographicMap, unitLayer, 0, diff, partialPositionList); if (JThrowable.pending !== null) return;
            if (!dropCellPositionHistory!.anyCellPositionWithDrop(partialPositionList)) { if (JThrowable.pending !== null) return;
                let x: i32 = unitLayer!.getXP(); if (JThrowable.pending !== null) return;
                let y: i32 = unitLayer!.getYP() + diff; if (JThrowable.pending !== null) return;
                { const jt = tiledLayerUtil!.keepOnMapX(tiledLayer, x, unitLayer!.getWidth()); if (JThrowable.pending !== null) return; x = jt; }; if (JThrowable.pending !== null) return;
                { const jt = tiledLayerUtil!.keepOnMapY(tiledLayer, y, unitLayer!.getHeight()); if (JThrowable.pending !== null) return; y = jt; }; if (JThrowable.pending !== null) return;
                unitLayer!.setPosition(x, y, unitLayer!.getZP()); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

@global export class SimpleSteeringVisitor extends SteeringVisitor {

    jclassName(): string {
        return "org.allbinary.game.layer.unit.SimpleSteeringVisitor";
    }
    jouter_SimpleSteeringVisitor: CollidableUnitBehavior | null = null;
    jwithOuter_SimpleSteeringVisitor(outer: CollidableUnitBehavior | null): SimpleSteeringVisitor {
        this.jouter_SimpleSteeringVisitor = outer;
        return this;
    }

    jinit_SimpleSteeringVisitor_0(): SimpleSteeringVisitor {
        super.jinit_SteeringVisitor_0();
        return this;
    }
        

        visit_1_Object(anyType: Object | null): Object | null {
            if (JThrowable.pending !== null) return null;
            let logUtil: LogUtil | null = LogUtil.getInstance(); if (JThrowable.pending !== null) return null;
            do {
                let ownerLayer: CollidableCompositeLayer | null = changetype<CollidableCompositeLayer | null>(anyType);
                if (jnn(this.getList()).size() > 0) { if (JThrowable.pending !== null) break;
                    let allbinaryLayer: CollidableCompositeLayer | null = changetype<CollidableCompositeLayer | null>(jnn(this.getList()).get(0)); if (JThrowable.pending !== null) break;
                    let clear: bool = this.jouter_SimpleSteeringVisitor!.steer(ownerLayer, allbinaryLayer); if (JThrowable.pending !== null) break;
                    if (clear) {
                        jnn(this.getList()).clear(); if (JThrowable.pending !== null) break;
                        { const jrv = jnn(NullUtil.getInstance()).NULL_OBJECT; if (JThrowable.pending !== null) break; return jrv; }
                    } if (JThrowable.pending !== null) break;
                    { const jrv = jnn(BooleanFactory.getInstance()).TRUE; if (JThrowable.pending !== null) break; return jrv; }
                } if (JThrowable.pending !== null) break;
                { const jrv = jnn(NullUtil.getInstance()).NULL_OBJECT; if (JThrowable.pending !== null) break; return jrv; }
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return null;
                logUtil!.put(commonStrings!.EXCEPTION, this, "visit", e); if (JThrowable.pending !== null) return null;
                return jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
            } if (JThrowable.pending !== null) return null;
            return null;
        }
}

