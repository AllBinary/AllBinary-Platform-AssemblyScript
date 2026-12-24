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
// import javax.microedition.lcdui.Graphics
// import org.allbinary.animation.AnimationInterfaceFactoryInterface
// import org.allbinary.animation.ProceduralAnimationInterfaceFactoryInterface
// import org.allbinary.game.health.Health
// import org.allbinary.game.identification.Group
// import org.allbinary.game.input.form.NullRTSFormInputFactory
// import org.allbinary.game.layer.AdvancedRTSGameLayer
// import org.allbinary.game.layer.AdvancedRTSProperties
// import org.allbinary.game.layer.PathFindingLayerInterface
// import org.allbinary.game.view.TileLayerPositionIntoViewPosition
// import org.allbinary.graphics.Rectangle
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.game.layer.RTSPlayerLayerInterface
// import org.allbinary.game.multiplayer.layer.RemoteInfo
// import org.allbinary.media.audio.AttackSound

@global export class WaypointLayer extends AdvancedRTSGameLayer {

    jclassName(): string {
        return "org.allbinary.game.layer.waypoint.WaypointLayer";
    }
    

    jinit_WaypointLayer_10(remoteInfo: RemoteInfo | null, parentLayer: PathFindingLayerInterface | null, groupInterface: StaticArray<Group | null> | null, rootName: string | null, name: string | null, animationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, proceduralAnimationInterfaceFactoryInterface: ProceduralAnimationInterfaceFactoryInterface | null, rectangle: Rectangle | null, x: i32, y: i32): WaypointLayer {
        if (JThrowable.pending !== null) return this;
        super.jinit_AdvancedRTSGameLayer_18(remoteInfo, parentLayer, AdvancedRTSProperties.createProperties(), groupInterface, rootName, name, new Health().jinit_Health_1(1000), NullRTSFormInputFactory.getInstance(), animationInterfaceFactoryInterface, animationInterfaceFactoryInterface, animationInterfaceFactoryInterface, animationInterfaceFactoryInterface, animationInterfaceFactoryInterface, proceduralAnimationInterfaceFactoryInterface, rectangle, x, y, new TileLayerPositionIntoViewPosition().jinit_TileLayerPositionIntoViewPosition_0()); if (JThrowable.pending !== null) return this;
        this.setCollidableInferface(new CollidableWaypointBehavior().jinit_CollidableWaypointBehavior_1(true)); if (JThrowable.pending !== null) return this;
        jnp(this.getWaypointBehavior()).setWaypoint(new Waypoint().jinit_Waypoint_2(this, AttackSound.getInstance())); if (JThrowable.pending !== null) return this;
        this.setAnimationInterface(this.indexedButShouldBeRotationAnimationInterface); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    construct(rtsPlayerLayerInterface: RTSPlayerLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.percentCompleteP = 100;
        this.initVisibility(rtsPlayerLayerInterface); if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        if (this.isVisible()) { if (JThrowable.pending !== null) return;
            super.paint(graphics); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    processTick(allBinaryLayerManager: AllBinaryLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        do {
            jnn(this.indexedButShouldBeRotationAnimationInterface).nextFrame(); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, "processTick", e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    damage(damage: i32, damageType: i32): void {
    }
    

    getDamage(damageType: i32): i32 {
        return 0;
    }
    

    setDestroyed(destroyed: bool): void {
        if (JThrowable.pending !== null) return;
        super.setDestroyed(destroyed); if (JThrowable.pending !== null) return;
        if (this.isDestroyed()) { if (JThrowable.pending !== null) return;
            jnp<WaypointCellPositionHistory | null>(WaypointCellPositionHistory.getInstance()).removeLayer(this); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getType(): i32 {
        if (JThrowable.pending !== null) return 0;
        return WaypointLayer.getStaticType();
    }
    

    static getStaticType(): i32 {
        return 4;
    }
    

    isSelfUpgradeable(): bool {
        return false;
    }
}

