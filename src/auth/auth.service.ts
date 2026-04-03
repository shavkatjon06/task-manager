import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Auth, AuthDocument } from './schema/auth.schema';
import { Model } from 'mongoose';
import bcrypt from 'bcrypt'
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(@InjectModel(Auth.name) private authModel: Model<AuthDocument>,
        private jwtService: JwtService
    ) { }

    async register(body) {
        const usernameTaken = await this.authModel.findOne({ username: body.username })
        if (usernameTaken) {
            throw new BadRequestException("Username already taken")
        }
        const hashedPassword = await bcrypt.hash(body.password, 10)
        const newUser = await this.authModel.create({
            username: body.username,
            password: hashedPassword
        })
        const payload = { sub: newUser._id, username: newUser.username }
        const token = this.jwtService.sign(payload)
        return { accessToken: token }
    }

    async login(body) {
        const user = await this.authModel.findOne({ username: body.username })
        if (!user) {
            throw new NotFoundException("User not found")
        }
        const passwordTrue = await bcrypt.compare(body.password, user.password)
        if (!passwordTrue) {
            throw new BadRequestException("Password wrong")
        }
        const payload = { sub: user._id, username: user.username }
        const token = this.jwtService.sign(payload)
        return { accessToken: token }
    }
}
