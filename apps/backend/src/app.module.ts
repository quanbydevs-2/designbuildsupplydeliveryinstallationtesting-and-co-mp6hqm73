import { Module } from "@nestjs/common"
import { ConfigModule } from "@nestjs/config"
import { FarmerModule } from "./modules/farmer/farmer.module"
import { LandParcelModule } from "./modules/landparcel/landparcel.module"
import { CropModule } from "./modules/crop/crop.module"
import { LivestockModule } from "./modules/livestock/livestock.module"
import { ProgramModule } from "./modules/program/program.module"
import { ApplicationModule } from "./modules/application/application.module"

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    FarmerModule, LandParcelModule, CropModule, LivestockModule, ProgramModule, ApplicationModule,
  ],
})
export class AppModule {}