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
// package org.allbinary.game.layer.geological.resources
// import org.allbinary.game.layer.SelectionHudPaintable
// import org.allbinary.game.layer.waypoint.WaypointLayer
// import org.allbinary.animation.AnimationInterfaceFactoryInterface
// import org.allbinary.animation.ProceduralAnimationInterfaceFactoryInterface
// import org.allbinary.game.identification.Group
// import org.allbinary.game.layer.PathFindingLayerInterface
// import org.allbinary.graphics.Rectangle
// import org.allbinary.game.multiplayer.layer.RemoteInfo

@global export class ResourceWaypointLayer extends WaypointLayer {

    jclassName(): string {
        return "org.allbinary.game.layer.geological.resources.ResourceWaypointLayer";
    }
    

    jinit_ResourceWaypointLayer_10(remoteInfo: RemoteInfo | null, parentLayer: PathFindingLayerInterface | null, groupInterface: StaticArray<Group | null> | null, rootName: string | null, name: string | null, animationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null, proceduralAnimationInterfaceFactoryInterface: ProceduralAnimationInterfaceFactoryInterface | null, rectangle: Rectangle | null, x: i32, y: i32): ResourceWaypointLayer {
        if (JThrowable.pending !== null) return this;
        super.jinit_WaypointLayer_10(remoteInfo, parentLayer, groupInterface, rootName, name, animationInterfaceFactoryInterface, proceduralAnimationInterfaceFactoryInterface, rectangle, x, y);
        return this;
    }
    

    createHudPaintable(): SelectionHudPaintable | null {
        if (JThrowable.pending !== null) return null;
        let rtsLayerHudPaintable: GeologicalResourceInfoHudPaintable | null = GeologicalResourceInfoHudPaintableSingleton.getInstance(); if (JThrowable.pending !== null) return null;
        rtsLayerHudPaintable!.setBasicColorP(this.allBinaryGameLayerManagerP!.getForegroundBasicColor()); if (JThrowable.pending !== null) return null;
        rtsLayerHudPaintable!.setRtsLayer(this); if (JThrowable.pending !== null) return null;
        return rtsLayerHudPaintable;
    }
    

    getHudPaintable(): SelectionHudPaintable | null {
        if (JThrowable.pending !== null) return null;
        let rtsLayerHudPaintable: GeologicalResourceInfoHudPaintable | null = GeologicalResourceInfoHudPaintableSingleton.getInstance(); if (JThrowable.pending !== null) return null;
        return rtsLayerHudPaintable;
    }
}

