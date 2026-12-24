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
// import org.allbinary.game.collision.CollisionType
// import org.allbinary.game.collision.CollisionTypeFactory
// import org.allbinary.game.layer.special.CollidableDestroyableDamageableBehavior

@global export class CollidableRTSBehavior extends CollidableDestroyableDamageableBehavior {

    jclassName(): string {
        return "org.allbinary.game.layer.CollidableRTSBehavior";
    }
    

    jinit_CollidableRTSBehavior_1(collidable: bool): CollidableRTSBehavior {
        if (JThrowable.pending !== null) return this;
        super.jinit_CollidableDestroyableDamageableBehavior_1(collidable);
        return this;
    }
    

    isCollision(ownerLayer: CollidableCompositeLayer | null, collidableInterfaceCompositeInterface: CollidableCompositeLayer | null): bool {
        if (JThrowable.pending !== null) return false;
        let collisionTypeFactory: CollisionTypeFactory | null = CollisionTypeFactory.getInstance(); if (JThrowable.pending !== null) return false;
        let collisionType: CollisionType | null = jnp<CollidableBaseBehavior | null>(collidableInterfaceCompositeInterface!.getCollidableInferface()).getCollisionTypeWith(ownerLayer); if (JThrowable.pending !== null) return false;
        if (collisionType == collisionTypeFactory!.PICKUP) {
        } else if (collisionType == collisionTypeFactory!.COLLISION) {
            return super.isCollision(ownerLayer, collidableInterfaceCompositeInterface);
        } else {
            if (collidableInterfaceCompositeInterface!.getX2() <= ownerLayer!.getXP() || collidableInterfaceCompositeInterface!.getY2() <= ownerLayer!.getYP() || collidableInterfaceCompositeInterface!.getYP() >= ownerLayer!.getY2() || collidableInterfaceCompositeInterface!.getXP() >= ownerLayer!.getX2()) { if (JThrowable.pending !== null) return false;
                return false;
            } else { if (JThrowable.pending !== null) return false;
                return true;
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    collide(ownerLayer: CollidableCompositeLayer | null, collidableInterfaceCompositeInterface: CollidableCompositeLayer | null): void {
        if (JThrowable.pending !== null) return;
        let collisionTypeFactory: CollisionTypeFactory | null = CollisionTypeFactory.getInstance(); if (JThrowable.pending !== null) return;
        let collisionType: CollisionType | null = jnp<CollidableBaseBehavior | null>(collidableInterfaceCompositeInterface!.getCollidableInferface()).getCollisionTypeWith(ownerLayer); if (JThrowable.pending !== null) return;
        if (collisionType == collisionTypeFactory!.PICKUP) {
        } else if (collisionType == collisionTypeFactory!.COLLISION) {
            super.collide(ownerLayer, collidableInterfaceCompositeInterface); if (JThrowable.pending !== null) return;
        } else {
            this.collideNone(ownerLayer, collidableInterfaceCompositeInterface); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    collideNone(ownerLayer: CollidableCompositeLayer | null, collidableInterface: CollidableCompositeLayer | null): void {
    }
}

