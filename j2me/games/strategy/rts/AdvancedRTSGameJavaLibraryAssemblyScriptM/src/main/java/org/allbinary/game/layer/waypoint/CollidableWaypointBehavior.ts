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
// import org.allbinary.game.layer.CollidableCompositeLayer
// import org.allbinary.game.layer.CollidableRTSBehavior
// import org.allbinary.game.collision.CollidableInterfaceCompositeInterface

@global export class CollidableWaypointBehavior extends CollidableRTSBehavior {

    jclassName(): string {
        return "org.allbinary.game.layer.waypoint.CollidableWaypointBehavior";
    }
    

    jinit_CollidableWaypointBehavior_1(collidable: bool): CollidableWaypointBehavior {
        if (JThrowable.pending !== null) return this;
        super.jinit_CollidableRTSBehavior_1(collidable);
        return this;
    }
    

    isCollision(ownerLayer: CollidableCompositeLayer | null, collisionLayer: CollidableCompositeLayer | null): bool {
        return false;
    }
    

    collide(ownerLayer: CollidableCompositeLayer | null, collisionLayer: CollidableCompositeLayer | null): void {
    }
    

    isCollisionInterface(ownerLayer: CollidableCompositeLayer | null, collidableInterface: CollidableInterfaceCompositeInterface | null): bool {
        return false;
    }
    

    collideInterface(ownerLayer: CollidableCompositeLayer | null, collidableInterface: CollidableInterfaceCompositeInterface | null): void {
    }
}

