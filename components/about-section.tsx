import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Briefcase, GraduationCap } from "lucide-react";

export function AboutSection() {
  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get to know more about my journey, experience, and what drives me as a developer.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Personal Info */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>Based in Your City, Country</span>
                </div>
                <div className="flex items-center gap-3">
                  <Briefcase className="h-4 w-4 text-muted-foreground" />
                  <span>5+ years of experience</span>
                </div>
                <div className="flex items-center gap-3">
                  <GraduationCap className="h-4 w-4 text-muted-foreground" />
                  <span>Computer Science Graduate</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold">Languages</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">English (Native)</Badge>
                  <Badge variant="secondary">Spanish (Conversational)</Badge>
                  <Badge variant="secondary">French (Basic)</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Story */}
          <Card>
            <CardHeader>
              <CardTitle>My Story</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                I started my journey in web development during college, where I fell in love 
                with the process of bringing ideas to life through code. What began as curiosity 
                quickly turned into a passion for creating digital experiences that matter.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Over the years, I&apos;ve had the privilege of working with startups and 
                established companies, helping them build scalable web applications and 
                intuitive user interfaces. I believe in writing clean, maintainable code 
                and staying up-to-date with the latest industry trends.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                When I&apos;m not coding, you can find me exploring new technologies, 
                contributing to open-source projects, or sharing knowledge through 
                blog posts and community meetups.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Experience Timeline */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-center mb-8">Experience</h3>
          <div className="space-y-6">
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="md:w-1/4">
                    <Badge variant="outline" className="mb-2">2022 - Present</Badge>
                    <p className="text-sm text-muted-foreground">Company Name</p>
                  </div>
                  <div className="md:w-3/4">
                    <h4 className="font-semibold text-lg mb-2">Senior Full Stack Developer</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      Lead development of multiple web applications using React, Node.js, and TypeScript. 
                      Mentored junior developers and implemented CI/CD pipelines that improved deployment efficiency by 40%.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="md:w-1/4">
                    <Badge variant="outline" className="mb-2">2020 - 2022</Badge>
                    <p className="text-sm text-muted-foreground">Previous Company</p>
                  </div>
                  <div className="md:w-3/4">
                    <h4 className="font-semibold text-lg mb-2">Frontend Developer</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      Developed responsive web applications and collaborated with design teams to implement 
                      pixel-perfect UI components. Improved application performance by 60% through optimization techniques.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}