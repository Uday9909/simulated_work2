import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Starting database seed...')

    // Clear existing data
    await prisma.bookmark.deleteMany()
    await prisma.application.deleteMany()
    await prisma.opportunity.deleteMany()
    await prisma.user.deleteMany()

    console.log('✅ Cleared existing data')

    // Create Admin User
    const adminPassword = await bcrypt.hash('admin123', 10)
    const admin = await prisma.user.create({
        data: {
            name: 'Admin User',
            email: 'admin@opportunityhub.com',
            password: adminPassword,
            role: 'ADMIN',
        },
    })
    console.log('✅ Created admin user: admin@opportunityhub.com / admin123')

    // Create Student Users
    const studentPassword = await bcrypt.hash('student123', 10)
    const student1 = await prisma.user.create({
        data: {
            name: 'John Doe',
            email: 'john@student.com',
            password: studentPassword,
            role: 'STUDENT',
        },
    })

    const student2 = await prisma.user.create({
        data: {
            name: 'Jane Smith',
            email: 'jane@student.com',
            password: studentPassword,
            role: 'STUDENT',
        },
    })
    console.log('✅ Created student users: john@student.com / student123, jane@student.com / student123')

    // Create Opportunities
    const opportunities = [
        {
            title: 'Frontend Developer Intern',
            company: 'Google',
            description: `Join Google's frontend team to build next-generation web applications using React, TypeScript, and modern web technologies.

Requirements:
• Strong knowledge of HTML, CSS, and JavaScript
• Experience with React.js or similar frameworks
• Understanding of responsive design principles
• Good problem-solving skills

What you'll learn:
• Building large-scale web applications
• Working with design systems
• Code review and best practices
• Agile development methodologies`,
            domain: 'WEB',
            location: 'Mountain View, CA (Hybrid)',
            applicationLink: 'https://careers.google.com',
        },
        {
            title: 'Machine Learning Research Intern',
            company: 'OpenAI',
            description: `Work with the research team at OpenAI on cutting-edge machine learning projects including large language models and reinforcement learning.

Requirements:
• Strong foundation in mathematics and statistics
• Experience with Python and ML frameworks (PyTorch/TensorFlow)
• Familiarity with deep learning concepts
• Published research is a plus

What you'll work on:
• Training and fine-tuning language models
• Research on AI safety and alignment
• Developing new ML architectures`,
            domain: 'ML',
            location: 'San Francisco, CA',
            applicationLink: 'https://openai.com/careers',
        },
        {
            title: 'Software Engineering Intern - Systems',
            company: 'Apple',
            description: `Join Apple's systems engineering team to work on low-level software that powers millions of devices worldwide.

Requirements:
• Strong knowledge of C/C++
• Understanding of operating systems concepts
• Experience with data structures and algorithms
• Familiarity with computer architecture

Projects:
• Kernel development and optimization
• Memory management systems
• Performance profiling and debugging`,
            domain: 'CORE_CS',
            location: 'Cupertino, CA',
            applicationLink: 'https://jobs.apple.com',
        },
        {
            title: 'Full Stack Developer Intern',
            company: 'Meta',
            description: `Build products that connect billions of people. Work on React, GraphQL, and distributed systems at scale.

Requirements:
• Experience with React and Node.js
• Understanding of databases and APIs
• Strong communication skills
• Passion for social impact

Benefits:
• Competitive salary
• Housing assistance
• Mentorship program
• Networking events`,
            domain: 'WEB',
            location: 'Menlo Park, CA',
            applicationLink: 'https://www.metacareers.com',
        },
        {
            title: 'AI/ML Engineer Intern',
            company: 'NVIDIA',
            description: `Work on AI infrastructure and deep learning frameworks that power the future of computing.

Requirements:
• Strong Python programming skills
• Experience with CUDA or GPU computing (preferred)
• Knowledge of deep learning frameworks
• Understanding of neural network architectures

Focus areas:
• GPU-accelerated machine learning
• Deep learning optimization
• AI model deployment`,
            domain: 'ML',
            location: 'Santa Clara, CA',
            applicationLink: 'https://nvidia.wd5.myworkdayjobs.com',
        },
        {
            title: 'Backend Engineering Intern',
            company: 'Stripe',
            description: `Build the financial infrastructure that powers internet businesses. Work with Ruby, Go, and distributed systems.

Requirements:
• Strong programming fundamentals
• Experience with at least one backend language
• Understanding of RESTful APIs
• Interest in fintech and payments

What you'll do:
• Build payment processing features
• Improve API reliability
• Work on fraud detection systems`,
            domain: 'WEB',
            location: 'San Francisco, CA (Remote)',
            applicationLink: 'https://stripe.com/jobs',
        },
        {
            title: 'Computer Vision Research Intern',
            company: 'Tesla',
            description: `Work on Autopilot and Full Self-Driving technology using state-of-the-art computer vision and deep learning.

Requirements:
• Strong background in computer vision
• Experience with PyTorch and CNNs
• Knowledge of image processing techniques
• Passion for autonomous vehicles

Projects:
• Object detection and tracking
• 3D scene understanding
• Real-time inference optimization`,
            domain: 'ML',
            location: 'Palo Alto, CA',
            applicationLink: 'https://www.tesla.com/careers',
        },
        {
            title: 'Distributed Systems Intern',
            company: 'Amazon',
            description: `Build highly scalable and reliable distributed systems that serve millions of customers worldwide.

Requirements:
• Strong knowledge of algorithms and data structures
• Experience with Java or C++
• Understanding of distributed computing concepts
• Familiarity with cloud services

What you'll learn:
• Building services at Amazon scale
• Designing for fault tolerance
• Performance optimization`,
            domain: 'CORE_CS',
            location: 'Seattle, WA',
            applicationLink: 'https://amazon.jobs',
        },
        {
            title: 'Security Engineering Intern',
            company: 'Microsoft',
            description: `Protect the world's computing infrastructure. Work on security research, threat detection, and secure software development.

Requirements:
• Knowledge of security fundamentals
• Experience with C/C++ or Python
• Understanding of cryptography basics
• Interest in reverse engineering

Focus areas:
• Threat modeling and analysis
• Secure code development
• Vulnerability research`,
            domain: 'CORE_CS',
            location: 'Redmond, WA (Hybrid)',
            applicationLink: 'https://careers.microsoft.com',
        },
        {
            title: 'NLP Research Intern',
            company: 'Anthropic',
            description: `Work on large language models and AI safety research at Anthropic.

Requirements:
• Strong NLP background
• Experience with transformers and attention mechanisms
• Python and PyTorch proficiency
• Interest in AI alignment

Research areas:
• Constitutional AI
• Interpretability research
• Large language model development`,
            domain: 'ML',
            location: 'San Francisco, CA',
            applicationLink: 'https://www.anthropic.com/careers',
        },
    ]

    for (const opp of opportunities) {
        await prisma.opportunity.create({
            data: {
                ...opp,
                createdBy: admin.id,
            },
        })
    }
    console.log(`✅ Created ${opportunities.length} opportunities`)

    // Create some bookmarks and applications for demo
    const allOpportunities = await prisma.opportunity.findMany()

    // Student 1 bookmarks first 3 opportunities
    for (let i = 0; i < 3; i++) {
        await prisma.bookmark.create({
            data: {
                userId: student1.id,
                opportunityId: allOpportunities[i].id,
            },
        })
    }

    // Student 1 applies to first 2 opportunities
    for (let i = 0; i < 2; i++) {
        await prisma.application.create({
            data: {
                userId: student1.id,
                opportunityId: allOpportunities[i].id,
            },
        })
    }

    console.log('✅ Created sample bookmarks and applications for John Doe')

    console.log('\n🎉 Seed completed successfully!')
    console.log('\n📋 Login Credentials:')
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    console.log('Admin:   admin@opportunityhub.com / admin123')
    console.log('Student: john@student.com / student123')
    console.log('Student: jane@student.com / student123')
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
}

main()
    .catch((e) => {
        console.error('❌ Seed failed:', e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
